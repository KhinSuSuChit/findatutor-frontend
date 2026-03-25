import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, PenTool, GraduationCap, ArrowRight } from 'lucide-react';
import SetupProfileModal from '../components/SetupProfileModal';
import { useState } from 'react';

export default function Home() {
  const { user } = useAuth();
  const [showSetup, setShowSetup] = useState(false);

  const needsProfileSetup = user && !user.hasStudentProfile && !user.hasTutorProfile;

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-b from-brand-50 to-white py-20 px-4 sm:px-6 lg:px-8 text-center rounded-3xl mt-4 border border-brand-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-brand-100/50 to-transparent"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight sm:text-6xl mb-6">
            Connecting curious minds with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">expert tutors.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you're looking to ace your next exam or want to share your expertise with others, FindATutor is the perfect platform to connect, learn, and grow.
          </p>
          
          {!user ? (
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/register" className="w-full sm:w-auto px-8 py-3.5 border border-transparent text-base font-medium rounded-xl text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-200 transition-all hover:-translate-y-0.5">
                Join for free
              </Link>
              <Link to="/login" className="w-full sm:w-auto px-8 py-3.5 border border-slate-300 text-base font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 shadow-sm transition-all">
                Sign in
              </Link>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-2xl shadow-xl shadow-slate-200/50 inline-block border border-slate-100 text-left">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome back!</h2>
              <p className="text-slate-600 mb-6">Ready to continue your learning journey?</p>
              
              {user.hasStudentProfile ? (
                 <Link to="/student" className="inline-flex items-center text-brand-600 font-semibold hover:text-brand-700 group">
                   Go to Student Dashboard <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </Link>
              ) : user.hasTutorProfile ? (
                 <Link to="/tutor" className="inline-flex items-center text-brand-600 font-semibold hover:text-brand-700 group">
                   Go to Tutor Dashboard <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </Link>
              ) : (
                <div>
                   <button 
                     onClick={() => setShowSetup(true)}
                     className="bg-brand-600 text-white px-6 py-2 rounded-lg font-medium shadow-md hover:bg-brand-700 transition-colors"
                   >
                     Complete Profile Setup
                   </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Setup Profile Modal implementation will go here */}
      {showSetup && <SetupProfileModal onClose={() => setShowSetup(false)} />}
    </div>
  );
}
