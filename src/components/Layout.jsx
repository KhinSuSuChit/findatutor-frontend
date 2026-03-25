import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, LogOut, User, LayoutDashboard } from 'lucide-react';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleDashboardRedirect = () => {
    // Basic redirect logic, may need refinement
    if (user?.hasStudentProfile) navigate('/student');
    else if (user?.hasTutorProfile) navigate('/tutor');
    else navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-brand-600">
            <BookOpen className="h-8 w-8" />
            <span className="text-xl font-bold tracking-tight">FindATutor</span>
          </Link>
          
          <nav className="flex items-center space-x-4">
            {user ? (
              <>
                <button
                  onClick={handleDashboardRedirect}
                  className="flex items-center space-x-1 text-slate-600 hover:text-brand-600 px-3 py-2 rounded-md font-medium transition-colors"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </button>
                <div className="flex items-center space-x-2 border-l border-slate-200 pl-4 ml-2">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-brand-100 text-brand-600 font-bold">
                    <User className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{user.email?.split('@')[0] || 'User'}</span>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-1 text-slate-500 hover:text-red-600 ml-4 transition-colors"
                    title="Log out"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-600 hover:text-brand-600 font-medium px-3 py-2">
                  Log in
                </Link>
                <Link to="/register" className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-all focus:ring-2 focus:ring-brand-500 focus:ring-offset-1">
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} FindATutor. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
