import { Routes, Route, NavLink } from 'react-router-dom';
import { Search, ClipboardList, User } from 'lucide-react';
import BrowseTutors from './BrowseTutors';
import RequestsList from './RequestsList';
import StudentProfile from './StudentProfile';
import CreateRequest from './CreateRequest';
import RequestDetails from './RequestDetails';

function DashboardLayout() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
      {/* Sidebar for Navigation within Student Dashboard */}
      <div className="w-full md:w-64 flex-shrink-0">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sticky top-24">
          <nav className="space-y-1">
            <NavLink 
              to="/student"
              end
              className={({ isActive }) => 
                `flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Search className="h-5 w-5" />
              <span>Browse Tutors</span>
            </NavLink>

            <NavLink 
              to="/student/requests"
              className={({ isActive }) => 
                `flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <ClipboardList className="h-5 w-5" />
              <span>My Requests</span>
            </NavLink>

            <NavLink 
              to="/student/profile"
              className={({ isActive }) => 
                `flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <User className="h-5 w-5" />
              <span>My Profile</span>
            </NavLink>
          </nav>
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-x-hidden">
        <Routes>
          <Route index element={<BrowseTutors />} />
          <Route path="requests" element={<RequestsList />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="new-request" element={<CreateRequest />} />
          <Route path="request/:id" element={<RequestDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  return <DashboardLayout />;
}
