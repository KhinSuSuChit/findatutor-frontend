import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { PlusCircle, Clock } from 'lucide-react';

export default function RequestsList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/requests/my');
      // Defensively parse nested data and fallback to array
      const data = res.data?.data || res.data?.content || res.data;
      setRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Requests</h1>
        <Link 
          to="/student/new-request" 
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-all flex items-center justify-center space-x-2"
        >
          <PlusCircle className="w-5 h-5" />
          <span>New Request</span>
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500">Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-200 rounded-xl shadow-sm">
          <p className="text-slate-500 mb-4">You haven't made any tutoring requests yet.</p>
          <Link to="/student/new-request" className="text-brand-600 font-medium hover:underline">
            Create your first request
          </Link>
        </div>
      ) : (
        <div className="bg-white shadow-sm border border-slate-200 rounded-xl overflow-hidden">
          <ul className="divide-y divide-slate-200">
            {requests.map((req) => (
              <li key={req.id} className="p-6 hover:bg-slate-50 transition-colors group">
                <Link to={`/student/request/${req.id}`} className="block">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <h2 className="text-lg font-semibold text-slate-900 line-clamp-1">{req.title || req.subject?.name + ' Request'}</h2>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium 
                          ${(req.status || 'OPEN') === 'OPEN' ? 'bg-green-100 text-green-800' : 
                            (req.status || 'OPEN') === 'CLOSED' ? 'bg-slate-100 text-slate-800' : 'bg-yellow-100 text-yellow-800'}`}
                        >
                          {req.status || 'OPEN'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-1">{req.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-slate-900">${req.budget}/hr</div>
                      <div className="text-xs text-slate-500 mt-1 flex items-center justify-end">
                        <Clock className="w-3 h-3 mr-1" />
                        {req.createdAt ? new Date(req.createdAt).toLocaleDateString() : 'Recently'}
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
