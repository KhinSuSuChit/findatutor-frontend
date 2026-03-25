import { Routes, Route, NavLink } from 'react-router-dom';
import { Search, BookOpen } from 'lucide-react';
import BrowseRequests from './BrowseRequests';
import MyApplications from './MyApplications';
import TutorRequestDetails from './RequestDetails';

function DashboardLayout() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
      {/* Sidebar for Navigation within Tutor Dashboard */}
      <div className="w-full md:w-64 flex-shrink-0">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sticky top-24">
          <nav className="space-y-1">
            <NavLink 
              to="/tutor"
              end
              className={({ isActive }) => 
                `flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Search className="h-5 w-5" />
              <span>Browse Requests</span>
            </NavLink>
            <NavLink 
              to="/tutor/applications"
              className={({ isActive }) => 
                `flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <BookOpen className="h-5 w-5" />
              <span>My Applications</span>
            </NavLink>
          </nav>
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1">
        <Routes>
          <Route index element={<BrowseRequests />} />
          <Route path="applications" element={<MyApplications />} />
          <Route path="request/:id" element={<TutorRequestDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default function TutorDashboard() {
  return <DashboardLayout />;
}
