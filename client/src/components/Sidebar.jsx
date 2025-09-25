import React from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import Link and useLocation
import {
  IoSearchOutline,
  IoPersonOutline,
  IoSettingsOutline,
} from 'react-icons/io5';
import { FiHome } from "react-icons/fi";
import { RiBookLine } from "react-icons/ri";
import { IoMdCheckboxOutline } from "react-icons/io";
import { TbClipboard } from "react-icons/tb";
import { TbFileText } from "react-icons/tb";

function Sidebar() {
  const location = useLocation(); // Hook to get current URL location

  const menuItems = [
    { name: 'หน้าแรกนักศึกษา', icon: FiHome, path: '/', exact: true }, // Added for Dashboard
    { name: 'ข้อมูลส่วนตัว', icon: IoPersonOutline, path: '/student-info' }, // Example
    { name: 'ข้อมูลลงทะเบียน', icon: RiBookLine, path: '/course-registration' }, // Example
    { name: 'ข้อมูลผลการศึกษา', icon: IoMdCheckboxOutline, path: '/education-info' }, // Example
    { name: 'ระบบงานอื่นๆ', icon: TbClipboard, path: '/other-reports' }, // Example
    { name: 'เมนูค้นหา', icon: IoSearchOutline, path: '/student-search', submenu: [
      { name: 'ค้นหารายวิชา', path: '/course-search' }, // Example
      { name: 'ค้นหาตารางสอน', path: '/report-search' }, // Example
      { name: 'ค้นหาตารางเรียน', path: '/student-search' },
      { name: 'ค้นหาตารางการใช้ห้อง', path: '/enrollment-search' }, // Example
    ]},
    { name: 'คู่มือการใช้งาน', icon: TbFileText, path: '/user-profile' },
  ];

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col py-6">
      <div className="px-6 mb-8 ">
        <img src="/src/assets/rmutr-logo.png" alt="RMUTR Logo" className="h-15" />
      </div>
      <nav className="flex-1">
        <ul>
          {menuItems.map((item, index) => (
            <li key={index} className="mb-2">
              <Link // Use Link component
                to={item.path}
                // Use location.pathname to check active state
                className={`flex items-center px-6 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200
                  ${(item.exact && location.pathname === item.path) || (!item.exact && location.pathname.startsWith(item.path))
                    ? 'bg-red-50 text-red-600 border-l-4 border-red-500' : ''}`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span>{item.name}</span>
              </Link>
              {item.submenu && (
                // Check if parent path is active to show submenu
                (item.exact && location.pathname === item.path) || (!item.exact && location.pathname.startsWith(item.path))
              ) && (
                  <ul className="pl-12 mt-1">
                    {item.submenu.map((subItem, subIndex) => (
                      <li key={subIndex}>
                        <Link // Use Link component for submenu
                          to={subItem.path}
                          className={`block py-1 text-sm text-gray-600 hover:text-red-500
                            ${location.pathname === subItem.path ? 'font-semibold text-red-500' : ''}`}
                        >
                          {subItem.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="px-6 mt-auto text-xs text-gray-400">
        &copy; 2025 Visionnet. All rights reserved
      </div>
    </aside>
  );
}

export default Sidebar;