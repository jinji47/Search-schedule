import React, { useState } from 'react';

function StudentSearchForm({ onSearch }) {
  const [facultyId, setFacultyId] = useState('1');
  const [studentId, setStudentId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ facultyId, studentId, firstName, lastName, status });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="semester" className="block text-sm font-medium text-gray-700 mb-1">คณะ</label>
          <select
            id="semester"
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md shadow-sm"
            value={facultyId}
            onChange={(e) => setFacultyId(e.target.value)}
          >
            <option value="1">1: วิศวกรรมศาสตร์</option>
            <option value="2">2: สถาปัตยกรรมศาสตร์และการออกแบบ</option>
            <option value="3">3: อุตสาหกรรมและเทคโนโลยี</option>
            <option value="4">4: อุตสาหกรรมการโรงแรมและการท่องเที่ยว</option>
            <option value="5">5: บริหารธุรกิจ</option>
            <option value="6">6: ศิลปศาสตร์</option>
          </select>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">สถานะภาพนักศึกษา</label>
          <select
            id="status"
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md shadow-sm"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">สถานภาพนักศึกษา</option>
            <option value="ปกติ">ปกติ</option>
            <option value="จบการศึกษา">จบการศึกษา</option>
            <option value="พ้นสภาพ">พ้นสภาพ</option>
          </select>
        </div>

        <div>
          <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-1">รหัสนักศึกษา</label>
          <input
            type="text"
            id="studentId"
            className="mt-1 block w-full pl-3 pr-10 py-2 shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="รหัสนักศึกษา"
          />
        </div>

        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">ชื่อ</label>
          <input
            type="text"
            id="firstName"
            className="mt-1 block w-full pl-3 pr-10 py-2 shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="ชื่อ"
          />
        </div>

        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">นามสกุล</label>
          <input
            type="text"
            id="lastName"
            className="mt-1 block w-full pl-3 pr-10 py-2 shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="นามสกุล"
          />
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <button
          type="submit"
          className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          ค้นหา
        </button>
      </div>
    </form>
  );
}

export default StudentSearchForm;