import React from 'react';
import { IoNotificationsOutline } from 'react-icons/io5'; // Example using react-icons

function Navbar() {
  return (
    <header className="flex items-center justify-between mx-4 px-6 py-3 rounded-md bg-white border-b border-gray-200 shadow-sm">
      <div></div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1 text-gray-600">
          <img src="https://flagcdn.com/w20/th.png" alt="Thai Flag" className="w-5 h-5" />
          <span>ไทย</span>
        </div>
        <button className="text-gray-600 hover:text-gray-800 focus:outline-none">
          <IoNotificationsOutline className="w-6 h-6" />
        </button>
        <div className="flex items-center space-x-2">
          <span className="text-gray-700 text-sm">นายจิรศาสตร์ ศรีตองอ่อน</span>
          <img
            src="../src/assets/fuckyou.jpg" // Placeholder image
            alt="User Avatar"
            className="w-10 h-10 rounded-full border-2 border-red-500"
          />
        </div>
      </div>
    </header>
  );
}

export default Navbar;