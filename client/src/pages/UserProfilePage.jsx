import React from 'react';
import { Link } from 'react-router-dom';

function UserProfilePage() {
  return (
    <>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">ข้อมูลผู้ใช้งาน</h2>
      <div className="text-sm breadcrumbs text-gray-500 mb-4">
        <ul>
          <li><Link to="/" className="hover:underline">หน้าหลัก</Link></li>
          <li><span className="text-red-500">ข้อมูลผู้ใช้งาน</span></li>
        </ul>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-700">หน้านี้จะแสดงข้อมูลโปรไฟล์ของผู้ใช้งาน</p>
        {/* Add user details form/display here */}
      </div>
    </>
  );
}

export default UserProfilePage;