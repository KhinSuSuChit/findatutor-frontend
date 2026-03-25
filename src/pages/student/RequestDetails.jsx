import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import { ArrowLeft, Clock, CheckCircle, XCircle, User } from 'lucide-react';

export default function RequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      // In a real app we might have GET /api/requests/:id, but if it doesn't exist 
      // we can fetch all and filter, or assume it exists. Let's fetch all and find it since 
      // the endpoint GET /api/requests/:id wasn't explicitly in the plan, but it's standard.
      // Alternatively, we use `requests/my` to find it.
      const myReqs = await api.get('/requests/my');
      let reqsData = myReqs.data?.data || myReqs.data?.content || myReqs.data;
      if(!Array.isArray(reqsData)) reqsData = [];
      const req = reqsData.find(r => r.id === id || String(r.id) === String(id));
      if (!req) {
        setError("Request not found");
        setLoading(false);
        return;
      }
      setRequest(req);

      // Fetch applications
      const appsRes = await api.get(`/requests/${id}/applications`);
      setApplications(appsRes.data?.data || appsRes.data);
    } catch (err) {
      setError("Failed to load request details");
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (appId, action) => {
    try {
      if (action === 'accept') {
        await api.put(`/applications/${appId}/unlock`);
      } else {
        await api.put(`/applications/${appId}/reject`);
      }
      fetchData(); // Refresh to see updated statuses
    } catch (err) {
      alert("Failed to process action");
    }
  };

  const handleClose = async () => {
    try {
      if(window.confirm('Are you sure you want to close this request?')) {
        await api.put(`/requests/${id}/close`);
        navigate('/student');
      }
    } catch (err) {
      alert("Failed to close request");
    }
  };

  if (loading) return <div className="text-center py-12 text-slate-500">Loading details...</div>;
  if (error) return <div className="text-center py-12 text-red-500">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link to="/student" className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-slate-900">{request.title || (`${request.subject?.name || 'Subject'} Tutoring`)}</h1>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium 
                ${(request.status || 'OPEN') === 'OPEN' ? 'bg-green-100 text-green-800' : 
                  (request.status || 'OPEN') === 'CLOSED' ? 'bg-slate-100 text-slate-800' : 'bg-yellow-100 text-yellow-800'}`}
              >
                {request.status || 'OPEN'}
              </span>
            </div>
            <div className="flex items-center text-sm text-slate-500 space-x-4">
              <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {request.createdAt ? new Date(request.createdAt).toLocaleDateString() : 'Recently'}</span>
              <span><strong>Budget:</strong> ${request.budget}/hr</span>
              {request.level && <span><strong>Level:</strong> {request.level}</span>}
              {request.mode && <span><strong>Mode:</strong> {request.mode}</span>}
              {request.location && <span><strong>Location:</strong> {request.location}</span>}
            </div>
          </div>

          <div className="flex space-x-3">
            {(request.status || 'OPEN') === 'OPEN' && (
              <button 
                onClick={handleClose}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-sm font-medium transition-colors"
              >
                Close Request
              </button>
            )}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Description</h3>
          <p className="text-slate-700 whitespace-pre-wrap">{request.description}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Applications ({applications.length})</h3>
          
          {applications.length === 0 ? (
            <p className="text-slate-500 italic">No tutors have applied to this request yet.</p>
          ) : (
            <div className="space-y-4">
              {applications.map(app => (
                <div key={app.id} className="border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50">
                  <div className="flex items-start space-x-4">
                    <div className="h-10 w-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{app.tutorName || 'Tutor'}</h4>
                      <p className="text-sm text-slate-600 line-clamp-2 mt-1">{app.message || 'No additional message provided.'}</p>
                      <div className="mt-2 flex items-center space-x-3 text-xs font-medium">
                        <span className={`px-2 py-0.5 rounded-full 
                          ${app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                            app.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                        >
                          {app.status}
                        </span>
                        {app.status === 'ACCEPTED' && app.contactInfo && (
                          <span className="text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">Contact: {app.contactInfo}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {(app.status === 'PENDING' || !app.status) && (request.status || 'OPEN') === 'OPEN' && (
                    <div className="flex space-x-2 sm:self-center">
                      <button 
                        onClick={() => handleAction(app.id, 'accept')}
                        className="flex items-center px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-md shadow-sm transition-colors"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" /> Accept
                      </button>
                      <button 
                        onClick={() => handleAction(app.id, 'reject')}
                        className="flex items-center px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-md shadow-sm transition-colors"
                      >
                        <XCircle className="w-4 h-4 mr-1" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
