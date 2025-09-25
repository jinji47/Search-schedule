import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom'; // Import Routes and Route

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import StudentSearchPage from './pages/StudentSearchPage'; // New page component
import DashboardPage from './pages/DashboardPage'; // Example additional page
import UserProfilePage from './pages/UserProfilePage'; // Example additional page
import LearnTimePage from './components/LearnTimePage';

function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <Routes> {/* Define routes here */}
            <Route path="/" element={<DashboardPage />} /> {/* Default route */}
            <Route path="/student-search" element={<StudentSearchPage />} />
            <Route path="/student-search/learn-time/:student_id" element={<LearnTimePage />} />
            <Route path="/user-profile" element={<UserProfilePage />} />
            {/* Add more routes for other menu items */}
            <Route path="*" element={<h2 className="text-red-500 text-3xl font-bold">404 Not Found</h2>} /> {/* Catch-all for undefined routes */}
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;