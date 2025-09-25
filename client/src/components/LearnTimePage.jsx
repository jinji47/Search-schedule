import React, { useEffect, useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import th from 'date-fns/locale/th'; // Thai locale
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { IoChevronForwardOutline, IoChevronBack } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const locales = {
  th: th,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});

const dayMap = {
  Monday: 0,
  Tuesday: 1,
  Wednesday: 2,
  Thursday: 3,
  Friday: 4,
  Saturday: 5,
  Sunday: 6,
};

const dayNamesTh = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];

const dayColorMap = {
  Monday: '#fde68a',     // เหลือง
  Tuesday: '#fca5a5',    // ชมพู
  Wednesday: '#a7f3d0',  // เขียวอ่อน
  Thursday: '#fdba74',   // ส้ม
  Friday: '#bfdbfe',     // ฟ้า
  Saturday: '#ddd6fe',   // ม่วง
  Sunday: '#f87171',     // เหลืองทอง
};



function LearnTimePage() {
  const { student_id } = useParams();
  const [student, setStudent] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8000/schedules/${student_id}/`)
      .then(res => res.json())
      .then(data => {
        setStudent(data.student);
        setSchedules(data.schedules || []);
        const newEvents = convertScheduleToEvents(data.schedules || []);
        setEvents(newEvents);
      })
      .catch(err => {
        console.error('โหลดข้อมูลล้มเหลว:', err);
      });
  }, [student_id]);

  const convertScheduleToEvents = (schedules) => {
    const baseWeek = getBaseWeek(); // เอาวันจันทร์ของสัปดาห์นี้
    return schedules.map((item) => {
      const [startTimeStr, endTimeStr] = item.time.split(' - ');
      const startDate = new Date(baseWeek);
      const endDate = new Date(baseWeek);

      const dayOffset = dayMap[item.day] ?? 0;
      startDate.setDate(startDate.getDate() + dayOffset);
      endDate.setDate(endDate.getDate() + dayOffset);

      const [startHour, startMin] = startTimeStr.split(':').map(Number);
      const [endHour, endMin] = endTimeStr.split(':').map(Number);

      startDate.setHours(startHour, startMin, 0, 0);
      endDate.setHours(endHour, endMin, 0, 0);

      return {
        start: startDate,
        end: endDate,
        allDay: false,
        subject_code: item.subject_code,
        sec: item.sec,
        room: item.room,
        teacher: item.teacher,
      };
    });
  };

  const CustomEventComponent = ({ event }) => {
    return (
      <div className="p-1 text-[8px] leading-tight whitespace-pre-line rounded-md bg-white/70 text-gray-800 shadow-sm">
        <div className="font-medium text-[6px] text-red-700">
          {event.subject_code} ({event.sec})
        </div>
        <div className="text-gray-700">{event.room}</div>
        <div className="italic text-gray-600">{event.teacher}</div>
      </div>
    );
  };

  const getBaseWeek = () => {
    const today = new Date();
    const day = today.getDay(); // 0 = Sunday, 1 = Monday, ...
    const diff = today.getDate() - day + (day === 0 ? -6 : 1); // set to Monday
    return new Date(today.setDate(diff));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pb-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">ค้นหาตารางเรียน</h2>
      <div className="text-sm breadcrumbs text-gray-500 mb-4">
        <ul className="flex items-center space-x-1">
          <li>
          </li>
          <li>
            <Link to="/" className="text-red-500 hover:underline">หน้าแรกนักศึกษา</Link>
          </li>
          <li>
            <IoChevronForwardOutline className="mx-1" />
          </li>
          <li aria-current="page"><Link to="/student-search" className='hover:underline'>ค้นหาตารางเรียน</Link></li>
        </ul>
      </div>

      <Link to="/student-search" className="px-6 py-1 border border-red-500 text-red-500 rounded-md">
        ย้อนกลับ
      </Link>

      {student && (
        <div className="bg-white shadow p-4 mt-4 mb-6 border border-green-500 rounded-md">
          <h2 className="text-xl font-semibold mb-2">ข้อมูลนักศึกษา</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 text-base">
            <div>
              <strong>รหัส:</strong> {student.id}
            </div>
            <div>
              <strong>ชื่อ:</strong> {student.name}
            </div>
            <div>
              <strong>สถานะ:</strong> {student.status}
            </div>
            <div>
              <strong>คณะ:</strong> {student.faculty}
            </div>
          </div>
        </div>
      )}

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        defaultView="week"
        views={['week']}
        style={{ height: 600 }}
        culture="th"
        min={new Date(1970, 0, 1, 8, 0)}
        max={new Date(1970, 0, 1, 23, 0)}
        components={{
          event: CustomEventComponent
        }}
        messages={{
          week: 'สัปดาห์',
          day: 'วัน',
          agenda: 'กำหนดการ',
          today: 'วันนี้',
          previous: 'ก่อนหน้า',
          next: 'ถัดไป',
        }}
        formats={{
          dayFormat: (date, culture, localizer) => {
            return dayNamesTh[date.getDay()];
          },
          weekdayFormat: (date, culture, localizer) => {
            return dayNamesTh[date.getDay()];
          },
        }}
        eventPropGetter={(event) => {
          const eventDay = event.start.toLocaleDateString('en-US', { weekday: 'long' });
          const backgroundColor = dayColorMap[eventDay] || '#e5e7eb'; // default สีเทาอ่อน
          return {
            style: {
              backgroundColor,
              borderRadius: '8px',
              color: 'black',
              border: 'none',
              padding: '2px',
            },
          };
        }}
      />

      <div className='mt-6'>
        <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-md">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">รหัสวิชา</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">SEC.</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">รายวิชา</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">อาจารย์ผู้สอน	</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">วันเวลาเรียน-ห้อง</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {schedules.map((item, index) => (
              <tr key={index}>
                <td className="px-6 py-4 text-sm">{item.subject_code}</td>
                <td className="px-6 py-4 text-sm">{item.sec}</td>
                <td className="px-6 py-4 text-sm">{item.subject}</td>
                <td className="px-6 py-4 text-sm">{item.teacher}</td>
                <td className="px-6 py-4 text-sm">{item.time} <br /> {item.room}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default LearnTimePage;
