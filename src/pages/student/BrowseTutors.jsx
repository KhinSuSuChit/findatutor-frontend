import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { MapPin, BookOpen, Star, Filter } from 'lucide-react';

export default function BrowseTutors() {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Server-side filter states
  const [subject, setSubject] = useState('');
  const [location, setLocation] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    fetchTutors();
  }, []); // Initial load

  const formatParam = (str) => {
    if (!str) return '';
    // Capitalize the first letter of each word to bypass backend case-sensitivity (yangon -> Yangon)
    return str.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const fetchTutors = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      // Only append if there is a value; backend treats "" differently than null (missing)
      if (subject.trim()) params.append('subject', formatParam(subject.trim()));
      if (location.trim()) params.append('location', formatParam(location.trim()));
      if (maxPrice) params.append('maxPrice', maxPrice);

      const queryString = params.toString() ? `?${params.toString()}` : '';
      const res = await api.get(`/tutors${queryString}`);
      
      // Some paginated API wrappers enclose the array inside .data or .content
      let data = res.data?.data || res.data?.content || res.data;
      if (!Array.isArray(data)) data = [];
      setTutors(data);
    } catch (err) {
      console.error(err);
      setTutors([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchTutors();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 bg-slate-50/50">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Browse Tutors</h2>
        
        <form onSubmit={handleFilterSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              placeholder="e.g. physics"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500 text-sm bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
            <input
              type="text"
              placeholder="e.g. yangon"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500 text-sm bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Max Price ($/hr)</label>
            <input
              type="number"
              placeholder="e.g. 50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full border border-slate-300 rounded-lg py-2 px-3 focus:ring-brand-500 focus:border-brand-500 text-sm bg-white"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-lg py-2 px-4 font-medium transition-colors flex items-center justify-center text-sm shadow-sm"
            >
              <Filter className="w-4 h-4 mr-2" />
              Apply Filters
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-500">Loading tutors...</div>
      ) : tutors.length === 0 ? (
        <div className="p-12 text-center text-slate-500">No tutors found matching your filters.</div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {tutors.map(tutor => (
             <li key={tutor.id} className="p-6 hover:bg-slate-50 transition-colors">
               <div className="flex flex-col sm:flex-row gap-6">
                 <div className="h-16 w-16 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0 text-brand-600 font-bold text-xl uppercase">
                   {tutor.headline ? tutor.headline.charAt(0) : 'T'}
                 </div>
                 
                 <div className="flex-1">
                   <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                     <div>
                       <h3 className="text-lg font-bold text-slate-900">{tutor.headline || 'Tutor'}</h3>
                       <div className="flex items-center text-sm text-slate-500 space-x-3 mt-1 flex-wrap gap-y-1">
                         {tutor.location && <span className="flex items-center whitespace-nowrap"><MapPin className="w-3.5 h-3.5 mr-1" /> {tutor.location}</span>}
                         {tutor.teachingMode && <span className="flex items-center whitespace-nowrap"><BookOpen className="w-3.5 h-3.5 mr-1" /> {tutor.teachingMode}</span>}
                         {tutor.rating && <span className="flex items-center text-amber-500 whitespace-nowrap"><Star className="w-3.5 h-3.5 mr-1 fill-current" /> {tutor.rating} ({tutor.totalReviews || 0})</span>}
                       </div>
                     </div>
                     <div className="text-left sm:text-right">
                       <div className="text-xl font-bold text-brand-600">${tutor.hourlyRate}<span className="text-sm font-normal text-slate-500">/hr</span></div>
                     </div>
                   </div>
                   <p className="mt-3 text-sm text-slate-700 line-clamp-3 leading-relaxed">{tutor.bio}</p>
                   
                   {tutor.languages && (
                     <div className="mt-3 text-xs font-medium text-slate-500 flex flex-wrap gap-2">
                        {tutor.languages.split(',').map((l, i) => (
                          <span key={i} className="px-2 py-1 bg-slate-100 rounded-md border border-slate-200">{l.trim()}</span>
                        ))}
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
