from typing import Union, Annotated, Optional, List
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Field, Session, SQLModel, create_engine, select, Relationship, and_
from pydantic import BaseModel
from datetime import time

class Students(SQLModel, table=True):
    id: Optional[str] = Field(default=None, primary_key=True)
    first_name: str
    last_name: str
    status: str

    faculty_id: Optional[int] = Field(default=None, foreign_key="faculties.id")
    faculty: Optional["Faculties"] = Relationship(back_populates="students")

    schedules: List["Schedules"] = Relationship(back_populates="student")

class Faculties(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    faculty: str

    students: List["Students"] = Relationship(back_populates="faculty")

class Schedules(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    sec: int
    subject_code: str
    subject_name: str
    room: str
    teacher: str
    day_of_week: str
    start_time: time
    end_time: time

    student_id: str = Field(foreign_key="students.id")
    student: Optional["Students"] = Relationship(back_populates="schedules")

class GetSchedule(BaseModel):
    faculty_id: int
    student_id: str
    first_name: str
    last_name: str
    status: str

DATABASE_URL = "mysql+pymysql://root:mypassword@mysql-db/schedules"
engine = create_engine(DATABASE_URL, echo=True)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session

SessionDep = Annotated[Session, Depends(get_session)]

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_start():
    create_db_and_tables()

@app.get("/")
def read_root():
    return { "message": "Hello World" }

@app.post("/faculties/", response_model=Faculties)
def create_faculty(faculty: Faculties, session: SessionDep):
    session.add(faculty)
    session.commit()
    session.refresh(faculty)
    return faculty

@app.post("/students/", response_model=Students)
def create_students(student: Students, session: SessionDep):
    session.add(student)
    session.commit()
    session.refresh(student)
    return student

@app.get("/schedules/")
def read_schedule(filter: Annotated[GetSchedule, Depends()],session: SessionDep):
    statement = (
            select(Faculties, Students)
            .join(Students, Faculties.id == Students.faculty_id)
    )

    conditions = [
        Faculties.id == filter.faculty_id,
        Students.id == filter.student_id,
        Students.first_name == filter.first_name,
        Students.last_name == filter.last_name,
    ]

    if filter.status:
        conditions.append(Students.status == filter.status)
    
    statement = statement.where(and_(*conditions))
    results = session.exec(statement).all()

    if len(results) == 0:
        raise HTTPException(status_code=404, detail="Schedule not found")


    data = [
        {
            "student_id": student.id,
            "student_name": student.first_name + " " + student.last_name,
            "student_status": student.status,
            "faculty": faculty.faculty
        }
        for faculty, student in results
    ]

    return { "message": "ok", "data": data}
            

@app.get("/schedules/{student_id}/")
def get_student_schedule(student_id: str, session: SessionDep):
    student = session.get(Students, student_id)

    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    schedule_data = [
        {
            "subject": s.subject_name,
            "subject_code": s.subject_code,
            "sec": s.sec,
            "day": s.day_of_week,
            "time": f"{s.start_time.strftime('%H:%M')} - {s.end_time.strftime('%H:%M')}",
            "room": f"{s.room}",
            "teacher": s.teacher
        }
        for s in student.schedules
    ]

    return {
        "student": {
            "id": student.id,
            "name": f"{student.first_name} {student.last_name}",
            "status": student.status,
            "faculty": student.faculty.faculty if student.faculty else None
        },
        "schedules": schedule_data
    }

@app.post("/schedules/", response_model=Schedules)
def create_schedule(schedule: Schedules, session: SessionDep):
    session.add(schedule)
    session.commit()
    session.refresh(schedule)
    return schedule
    