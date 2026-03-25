import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import { ArrowLeft, Clock, Send } from 'lucide-react';

export default function TutorRequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Application form state
  const [message, setMessage] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [applying, setApplying] = useState(false);
  const [applyError, setApplyError] = useState(null);

  useEffect(() => {
    fetchRequestDetails();
  }, [id]);

  const fetchRequestDetails = async () => {
    try {
      // Again, if GET /api/requests/:id is missing, we fetch all and filter
      const res = await api.get('/requests');
      let reqsData = res.data?.data || res.data?.content || res.data;
      if(!Array.isArray(reqsData)) reqsData = [];
      const req = reqsData.find(r => String(r.id) === String(id));
      if (!req) {
        setError("Request not found");
      } else {
        setRequest(req);
      }
    } catch (err) {
      setError("Failed to load request details");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    setApplying(true);
    setApplyError(null);
    try {
      await api.post('/applications', {
        requestId: id,
        message,
        contactInfo
      });
      // Redirect to applications tracking page on success
      navigate('/tutor/applications');
    } catch (err) {
      setApplyError(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="text-center py-12 text-slate-500">Loading details...</div>;
  if (error || !request) return <div className="text-center py-12 text-red-500">{error || "Request not found"}</div>;

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <Link to="/tutor" className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Browse
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{request.title || (`${request.subject?.name || 'Subject'} Tutoring`)}</h1>
              <div className="flex items-center text-sm text-slate-500 space-x-4 mt-2">
                <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> Posted {request.createdAt ? new Date(request.createdAt).toLocaleDateString() : 'Recently'}</span>
              </div>
            </div>
            <div className="bg-brand-50 p-4 rounded-xl text-center min-w-[120px]">
              <div className="text-sm text-brand-700 font-semibold uppercase tracking-wider mb-1">Budget</div>
              <div className="text-2xl font-bold text-brand-600">${request.budget}<span className="text-sm font-normal text-brand-500">/hr</span></div>
            </div>
          </div>

          <div className="prose max-w-none text-slate-700 mt-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Description</h3>
            <p className="whitespace-pre-wrap">{request.description}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
             <div>
               <span className="text-slate-500 text-sm block">Subject Area</span>
               <span className="font-medium text-slate-900">{request.subject?.name || 'Not specified'}</span>
             </div>
             <div>
               <span className="text-slate-500 text-sm block">Level</span>
               <span className="font-medium text-slate-900">{request.level || 'Beginner'}</span>
             </div>
             <div>
               <span className="text-slate-500 text-sm block">Mode</span>
               <span className="font-medium text-slate-900">{request.mode || 'Online'}</span>
             </div>
             <div className="sm:col-span-3">
               <span className="text-slate-500 text-sm block">Location</span>
               <span className="font-medium text-slate-900">{request.location || 'Not specified'}</span>
             </div>
          </div>
        </div>

        {/* Application Form */}
        <div className="p-6 sm:p-8 bg-slate-50/50">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Apply for this Request</h2>
          
          <form onSubmit={handleApply} className="space-y-6 max-w-2xl">
            {applyError && (
              <div className="bg-red-50 text-red-700 p-4 border border-red-200 rounded-md text-sm">
                {applyError}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Your Message to the Student
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi! I have 3 years of experience teaching this subject and I'd love to help you out..."
                className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500"
              />
              <p className="mt-1 text-xs text-slate-500">Highlight why you're a good fit for their specific needs.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Contact Information (Optional via platform, but helpful)
              </label>
              <input
                type="text"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="Email or phone number for scheduling"
                className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={applying || (request.status || 'OPEN') !== 'OPEN'}
                className="w-full sm:w-auto px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {applying ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Application</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
