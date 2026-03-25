import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { Clock, Filter, MapPin, BookOpen } from 'lucide-react';

export default function BrowseRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [subject, setSubject] = useState('');
  const [location, setLocation] = useState('');
  const [level, setLevel] = useState('');
  const [mode, setMode] = useState('');
  const [maxBudget, setMaxBudget] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const formatParam = (str) => {
    if (!str) return '';
    return str.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      // Use formatParam to defensively handle backend case-sensitivity on Location/Subject
      if (subject.trim()) params.append('subject', formatParam(subject.trim()));
      if (location.trim()) params.append('location', formatParam(location.trim()));
      if (level.trim()) params.append('level', level.trim());
      if (mode.trim()) params.append('mode', mode.trim());
      if (maxBudget) params.append('maxBudget', maxBudget);

      const queryString = params.toString() ? `?${params.toString()}` : '';
      const res = await api.get(`/requests${queryString}`);
      let data = res.data?.data || res.data?.content || res.data;
      if (!Array.isArray(data)) data = [];
      
      // The backend may or may not filter by OPEN status, but we ensure it locally
      setRequests(data.filter(r => (r.status || 'OPEN') === 'OPEN'));
    } catch (err) {
      console.error(err);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchRequests();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 bg-slate-50/50">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Available Tutoring Opportunities</h2>
        
        <form onSubmit={handleFilterSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
          <div className="lg:col-span-1">
            <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              placeholder="e.g. math"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500 text-sm bg-white"
            />
          </div>
          <div className="lg:col-span-1">
            <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
            <input
              type="text"
              placeholder="e.g. remote"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500 text-sm bg-white"
            />
          </div>
          <div className="lg:col-span-1">
            <label className="block text-xs font-medium text-slate-700 mb-1">Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500 text-sm bg-white"
            >
              <option value="">Any</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div className="lg:col-span-1">
            <label className="block text-xs font-medium text-slate-700 mb-1">Mode</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500 text-sm bg-white"
            >
              <option value="">Any</option>
              <option value="Online">Online</option>
              <option value="In-Person">In-Person</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
          <div className="lg:col-span-1">
            <label className="block text-xs font-medium text-slate-700 mb-1">Max Budget</label>
            <input
              type="number"
              placeholder="$"
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500 text-sm bg-white"
            />
          </div>
          <div className="lg:col-span-1">
            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-lg py-2 px-4 font-medium transition-colors flex items-center justify-center text-sm shadow-sm"
            >
              <Filter className="w-4 h-4 mr-1 lg:mr-0 xl:mr-1" />
              <span className="lg:hidden xl:inline">Search</span>
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-500">Loading opportunities...</div>
      ) : requests.length === 0 ? (
        <div className="p-12 text-center text-slate-500">No open requests found matching your filters.</div>
      ) : (
        <ul className="divide-y divide-slate-100 max-h-[800px] overflow-y-auto">
          {requests.map(req => (
            <li key={req.id} className="p-6 hover:bg-slate-50 transition-colors group">
              <Link to={`/tutor/request/${req.id}`} className="block">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                      {req.title || (`${req.subject?.name || 'Subject'} Tutoring`)}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">{req.description}</p>
                    <div className="mt-2 flex items-center space-x-4 text-xs tracking-wide">
                      {req.level && <span className="font-medium text-slate-700">Level: {req.level}</span>}
                      {req.mode && <span className="text-slate-500 flex items-center"><BookOpen className="w-3.5 h-3.5 mr-1" /> {req.mode}</span>}
                      {req.location && <span className="text-slate-500 flex items-center truncate max-w-[150px]"><MapPin className="w-3.5 h-3.5 mr-1" /> {req.location}</span>}
                    </div>
                  </div>
                  <div className="sm:text-right flex-shrink-0">
                    <div className="text-lg font-bold text-brand-600">${req.budget}/hr</div>
                    <div className="text-xs text-slate-500 mt-1 flex items-center sm:justify-end">
                      <Clock className="w-3 h-3 mr-1" />
                      {req.createdAt ? new Date(req.createdAt).toLocaleDateString() : 'Recently'}
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
