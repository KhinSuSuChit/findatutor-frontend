import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { GraduationCap, PenTool, X } from 'lucide-react';

export default function SetupProfileModal({ onClose }) {
  const { user, login } = useAuth(); // Need to refresh user after creation.. we might just reload from /users/me
  const navigate = useNavigate();
  const [role, setRole] = useState(null); // 'student' | 'tutor'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [location, setLocation] = useState('');
  const [gradeLevel, setGradeLevel] = useState('High School');
  const [headline, setHeadline] = useState('');
  const [bio, setBio] = useState('');
  const [hourlyRate, setHourlyRate] = useState(25);
  const [education, setEducation] = useState('');
  const [experienceYears, setExperienceYears] = useState(0);
  const [languages, setLanguages] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [teachingMode, setTeachingMode] = useState('Online');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (role === 'student') {
        await api.post('/students/profile', { gradeLevel, location });
        // The context needs a way to refresh, a quick reload works for now
        window.location.href = '/student';
      } else if (role === 'tutor') {
        const payload = {
          headline,
          bio,
          hourlyRate: Number(hourlyRate),
          location,
          education,
          experienceYears: Number(experienceYears),
          languages,
          phoneNumber,
          teachingMode,
          available: true,
          profilePhoto: "default_tutor.jpg",
          rating: 0,
          totalReviews: 0
        };
        await api.post('/tutors/profile', payload);
        window.location.href = '/tutor';
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create profile. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm px-4">
      <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl overflow-hidden relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-md"
        >
          <X className="h-6 w-6" />
        </button>
        
        <div className="px-6 py-6 sm:p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-900">Choose your path</h3>
            <p className="mt-2 text-slate-600">Select how you want to use FindATutor</p>
          </div>

          {!role ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={() => setRole('student')}
                className="flex flex-col items-center justify-center p-6 border-2 border-slate-200 rounded-xl hover:border-brand-500 hover:bg-brand-50 transition-all group"
              >
                <div className="h-16 w-16 bg-brand-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="h-8 w-8 text-brand-600" />
                </div>
                <span className="font-semibold text-slate-900 text-lg">I'm a Student</span>
                <span className="text-sm text-slate-500 mt-2 text-center">Looking for help and personalized tutoring</span>
              </button>

              <button 
                onClick={() => setRole('tutor')}
                className="flex flex-col items-center justify-center p-6 border-2 border-slate-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
              >
                <div className="h-16 w-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <PenTool className="h-8 w-8 text-indigo-600" />
                </div>
                <span className="font-semibold text-slate-900 text-lg">I'm a Tutor</span>
                <span className="text-sm text-slate-500 mt-2 text-center">Ready to share knowledge and earn</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <button 
                  type="button" 
                  onClick={() => setRole(null)}
                  className="text-sm text-slate-500 hover:text-slate-700 underline flex-shrink-0"
                >
                  &larr; Back
                </button>
                <h4 className="text-lg font-semibold text-slate-800 border-l border-slate-200 pl-3">
                  {role === 'student' ? 'Student Setup' : 'Tutor Setup'}
                </h4>
              </div>
              
              {error && (
                <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                <input 
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. New York, NY or Online"
                  className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                />
              </div>

              {role === 'student' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Grade Level</label>
                  <select 
                    value={gradeLevel}
                    onChange={(e) => setGradeLevel(e.target.value)}
                    className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                  >
                    <option>Elementary School</option>
                    <option>Middle School</option>
                    <option>High School</option>
                    <option>Undergraduate</option>
                    <option>Graduate</option>
                    <option>Other</option>
                  </select>
                </div>
              )}

              {role === 'tutor' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Headline</label>
                    <input 
                      type="text"
                      required
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                      placeholder="e.g. Expert Math & Science Tutor"
                      className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
                    <textarea 
                      required
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Tell students about your experience..."
                      className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hourly Rate ($)</label>
                    <div className="relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-slate-500 sm:text-sm">$</span>
                      </div>
                      <input 
                        type="number" 
                        required
                        min="5"
                        max="200"
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(e.target.value)}
                        className="w-full pl-7 border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Teaching Mode</label>
                    <select 
                      value={teachingMode}
                      onChange={(e) => setTeachingMode(e.target.value)}
                      className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                    >
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                      <option value="Both">Both</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Education</label>
                      <input 
                        type="text"
                        required
                        value={education}
                        onChange={(e) => setEducation(e.target.value)}
                        placeholder="e.g. M.Tech Computer Science"
                        className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Experience (Years)</label>
                      <input 
                        type="number"
                        required
                        min="0"
                        value={experienceYears}
                        onChange={(e) => setExperienceYears(e.target.value)}
                        className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Languages</label>
                      <input 
                        type="text"
                        required
                        value={languages}
                        onChange={(e) => setLanguages(e.target.value)}
                        placeholder="e.g. English, Spanish"
                        className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                      <input 
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="e.g. 1234567890"
                        className="w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="pt-2">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white py-2.5 rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50"
                >
                  {loading ? 'Setting up...' : 'Complete Profile'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
