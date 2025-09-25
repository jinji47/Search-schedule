import React from 'react';
import { useNavigate } from 'react-router-dom';

function StudentResultsTable({ data }) {
  const navigate = useNavigate(); // ใช้ navigate จาก react-router

  if (!data || data.length === 0) {
    return <p className="text-gray-500 mt-4">ไม่พบข้อมูลนักศึกษา</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
        <thead className="bg-red-600 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold">รหัสนักศึกษา</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">ชื่อ - นามสกุล</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">สถานะภาพนักศึกษา</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">คณะ</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((student) => (
            <tr
              key={student.student_id}
              className="cursor-pointer hover:bg-gray-100 transition"
              onClick={() => navigate(`learn-time/${student.student_id}`)}
            >
              <td className="px-6 py-4 text-sm">{student.student_id}</td>
              <td className="px-6 py-4 text-sm">{student.student_name}</td>
              <td className="px-6 py-4 text-sm">{student.student_status}</td>
              <td className="px-6 py-4 text-sm">{student.faculty}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 ml-2 text-sm text-gray-600">{data.length} รายการ</div>
    </div>
  );
}

export default StudentResultsTable;
