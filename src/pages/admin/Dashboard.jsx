import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { CheckCircle, Plus, XCircle, Settings } from 'lucide-react';

export default function AdminDashboard() {
  const [subjects, setSubjects] = useState([]);
  const [pendingSubjects, setPendingSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Add new subject form
  const [newSubjectName, setNewSubjectName] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [subsRes, pendingRes] = await Promise.all([
        api.get('/subjects'),
        api.get('/admin/subjects/pending').catch(() => ({ data: [] })) // In case endpoint is restricted/missing
      ]);
      setSubjects(subsRes.data?.data || subsRes.data);
      setPendingSubjects(pendingRes.data?.data || pendingRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await api.put(`/admin/subjects/${id}/approve`);
      fetchData();
    } catch (err) {
      alert("Failed to approve subject.");
    }
  };

  const handleAddNew = async (e) => {
    e.preventDefault();
    if (!newSubjectName.trim()) return;
    
    setAdding(true);
    try {
      await api.post('/admin/subjects', { name: newSubjectName });
      setNewSubjectName('');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add subject");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center space-x-3 mb-8">
        <div className="h-12 w-12 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-md">
          <Settings className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Control Panel</h1>
          <p className="text-slate-500 mt-1">Manage platform resources and subjects</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Pending Subjects Approvals */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 bg-yellow-50/50">
            <h2 className="text-xl font-bold text-slate-900">Pending Subject Suggestions</h2>
            <p className="text-sm text-slate-500 mt-1">Review subjects suggested by tutors</p>
          </div>
          <div className="p-6 flex-1">
            {loading ? (
              <div className="text-center text-slate-500 py-8">Loading...</div>
            ) : pendingSubjects.length === 0 ? (
              <div className="text-center text-slate-500 py-12 italic border-2 border-dashed border-slate-200 rounded-xl">
                No pending suggestions at this time.
              </div>
            ) : (
              <ul className="space-y-4">
                {pendingSubjects.map(sub => (
                  <li key={sub.id} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg">
                    <span className="font-semibold text-slate-800">{sub.name}</span>
                    <button 
                      onClick={() => handleApprove(sub.id)}
                      className="flex items-center px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-md shadow-sm transition-colors"
                    >
                      <CheckCircle className="w-4 h-4 mr-1.5" /> Approve
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Manage Catalog */}
        <div className="space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Add New Subject</h2>
              <p className="text-sm text-slate-500 mt-1">Directly curate the subject catalog</p>
            </div>
            <div className="p-6">
              <form onSubmit={handleAddNew} className="flex space-x-3">
                <input 
                  type="text" 
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  placeholder="e.g. Organic Chemistry"
                  className="flex-1 border border-slate-300 rounded-lg py-2.5 px-3 focus:ring-brand-500 focus:border-brand-500"
                />
                <button 
                  type="submit"
                  disabled={adding || !newSubjectName.trim()}
                  className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50 flex items-center"
                >
                  <Plus className="w-5 h-5 mr-1" /> Add
                </button>
              </form>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[400px]">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Active Subjects Library</h2>
              <p className="text-sm text-slate-500 mt-1">Total {subjects.length} subjects in catalog</p>
            </div>
            <div className="overflow-y-auto p-6 flex-1">
              <div className="flex flex-wrap gap-2">
                {subjects.map(sub => (
                  <span key={sub.id} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-800 border border-slate-200">
                    {sub.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
