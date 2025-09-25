import React, { useState } from 'react';
import StudentSearchForm from '../components/StudentSearchFrom';
import StudentResultsTable from '../components/StudentResultsTable';
import { Link } from 'react-router-dom'; // For breadcrumbs
import { IoChevronForwardOutline } from 'react-icons/io5';

function StudentSearchPage() {
  const [searchResults, setSearchResults] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSearch = async (searchCriteria) => {
    const queryParams = new URLSearchParams();
    if (searchCriteria.facultyId) queryParams.append("faculty_id", searchCriteria.facultyId);
    if (searchCriteria.studentId) queryParams.append("student_id", searchCriteria.studentId);
    if (searchCriteria.firstName) queryParams.append("first_name", searchCriteria.firstName);
    if (searchCriteria.lastName) queryParams.append("last_name", searchCriteria.lastName);
    if (searchCriteria.status) queryParams.append("status", searchCriteria.status);

    console.log(queryParams);
    const queryURL = `http://localhost:8000/schedules/?${queryParams.toString()}`;
    console.log(queryURL);

    try {
      const response = await fetch(queryURL);
      if (!response.ok) throw new Error("ไม่พบข้อมูลนักศึกษา");

      const result = await response.json();
      setSearchResults(Array.isArray(result?.data) ? result.data : []);
      setErrorMessage("");
    } catch(error) {
    console.error("Fetch Error:", error);
    setSearchResults([]);
    setErrorMessage(error.message || "เกิดข้อผิดพลาดบางอย่าง");
    }
  };

  console.log(searchResults.length)

  return (
    <>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">ค้นหาตารางเรียน</h2>

      {/* Breadcrumb - using Link for navigation */}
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

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <StudentSearchForm onSearch={handleSearch} />
      </div>
      { searchResults.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <StudentResultsTable data={searchResults} />
          </div>
      )}

    </>
  );
}

export default StudentSearchPage;