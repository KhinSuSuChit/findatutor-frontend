import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { MessageSquare, Calendar } from 'lucide-react';

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications/my');
      setApplications(res.data?.data || res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-xl font-bold text-slate-900">My Applications</h2>
        <p className="text-sm text-slate-500 mt-1">Track the status of your tutoring applications</p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-500">Loading applications...</div>
      ) : applications.length === 0 ? (
        <div className="p-12 text-center text-slate-500">
          <p>You haven't applied to any requests yet.</p>
          <Link to="/tutor" className="text-brand-600 font-medium hover:underline mt-2 inline-block">
            Browse available requests
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {applications.map(app => (
            <li key={app.id} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-slate-900">Application for Request #{app.requestId}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium 
                      ${app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                        app.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                    >
                      {app.status}
                    </span>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 mt-3">
                    <div className="flex items-center text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      <MessageSquare className="w-3 h-3 mr-1" /> Your Message
                    </div>
                    <p className="text-sm text-slate-700 line-clamp-3">{app.message}</p>
                  </div>
                </div>
                
                <div className="md:w-48 flex-shrink-0 md:text-right text-sm">
                  <div className="text-slate-500 flex items-center md:justify-end">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    Applied: {new Date(app.createdAt).toLocaleDateString()}
                  </div>
                  {app.status === 'ACCEPTED' && (
                    <div className="mt-4 p-3 bg-brand-50 border border-brand-100 rounded-lg text-left">
                      <p className="text-xs font-bold text-brand-700 uppercase mb-1">Success!</p>
                      <p className="text-xs text-brand-600">The student accepted your application. Please reach out to them directly.</p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
