import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { User, MapPin, GraduationCap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function StudentProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    gradeLevel: 'High School',
    location: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/students/profile/me');
      if (res.data) {
        setProfile({
          gradeLevel: res.data.gradeLevel || 'High School',
          location: res.data.location || ''
        });
      }
    } catch (err) {
      if (err.response?.status !== 404) {
        setMessage({ type: 'error', text: 'Failed to load profile details.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      // POST acts as an upsert/update
      await api.post('/students/profile', profile);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-slate-500">Loading profile...</div>;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center space-x-4">
          <div className="h-16 w-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Student Profile</h2>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {message.text && (
          <div className={`mb-6 p-4 rounded-md text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6 max-w-xl">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              <span className="flex items-center"><GraduationCap className="h-4 w-4 mr-1"/> Grade Level</span>
            </label>
            <select
              value={profile.gradeLevel}
              onChange={(e) => setProfile(prev => ({ ...prev, gradeLevel: e.target.value }))}
              className="w-full border border-slate-300 rounded-lg py-2.5 px-3 focus:ring-brand-500 focus:border-brand-500 bg-white shadow-sm"
            >
              <option value="Middle School">Middle School</option>
              <option value="High School">High School</option>
              <option value="College/Undergraduate">College/Undergraduate</option>
              <option value="Graduate">Graduate</option>
              <option value="Adult/Professional">Adult/Professional</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              <span className="flex items-center"><MapPin className="h-4 w-4 mr-1"/> Location</span>
            </label>
            <input
              type="text"
              required
              value={profile.location}
              onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
              placeholder="e.g. New York, NY or Online"
              className="w-full border border-slate-300 rounded-lg py-2.5 px-3 focus:ring-brand-500 focus:border-brand-500 shadow-sm"
            />
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
