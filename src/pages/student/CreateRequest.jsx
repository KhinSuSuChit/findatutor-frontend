import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { ArrowLeft } from 'lucide-react';

export default function CreateRequest() {
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    subjectId: '',
    title: '',
    description: '',
    budget: '',
    level: 'Beginner',
    location: '',
    mode: 'Online'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch available subjects
    api.get('/subjects').then(res => {
      const data = res.data?.data || res.data;
      setSubjects(data);
      if (data.length > 0) {
        setFormData(prev => ({ ...prev, subjectId: data[0].id }));
      }
    }).catch(err => {
      console.error('Failed to fetch subjects', err);
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.post('/requests', {
        ...formData,
        budget: Number(formData.budget)
      });
      navigate('/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <button 
          onClick={() => navigate('/student')}
          className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Dashboard
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Create New Tutor Request</h1>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 border-l-4 border-red-400 mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
            <select
              name="subjectId"
              required
              value={formData.subjectId}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-md py-2.5 px-3 focus:ring-brand-500 focus:border-brand-500 bg-white"
            >
              {subjects.length === 0 ? <option value="">Loading subjects...</option> : null}
              {subjects.map(sub => (
                <option key={sub.id} value={sub.id}>{sub.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Need help with AP Calculus BC"
              className="w-full border border-slate-300 rounded-md py-2 px-3 focus:ring-brand-500 focus:border-brand-500 placeholder-slate-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="What specifically do you need help with? Topics, assignments, goals..."
              className="w-full border border-slate-300 rounded-md py-2 px-3 focus:ring-brand-500 focus:border-brand-500 placeholder-slate-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Budget ($/hr)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  name="budget"
                  required
                  min="5"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full pl-7 border border-slate-300 rounded-md py-2 px-3 focus:ring-brand-500 focus:border-brand-500"
                  placeholder="25"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Level</label>
              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md py-2 px-3 focus:ring-brand-500 focus:border-brand-500 bg-white"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mode</label>
              <select
                name="mode"
                value={formData.mode}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md py-2 px-3 focus:ring-brand-500 focus:border-brand-500 bg-white"
              >
                <option value="Online">Online</option>
                <option value="In-Person">In-Person</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              required
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Online, University Library"
              className="w-full border border-slate-300 rounded-md py-2 px-3 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50 flex items-center"
            >
              {loading ? 'Creating...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
