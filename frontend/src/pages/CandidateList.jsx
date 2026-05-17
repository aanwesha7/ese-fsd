import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import api from '../services/api';
import { Search, Filter, Trash2, Bookmark, BookmarkCheck } from 'lucide-react';

const CandidateList = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortByExp, setSortByExp] = useState(false);

  const fetchCandidates = async () => {
    try {
      const res = await api.get('/candidates');
      setCandidates(res.data);
    } catch (error) {
      console.error("Failed to fetch candidates", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const toggleSave = async (id) => {
    try {
      await api.post(`/save/${id}`);
      fetchCandidates();
    } catch (error) {
      console.error("Failed to save candidate", error);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this candidate?')) {
      try {
        await api.delete(`/candidates/${id}`);
        fetchCandidates();
      } catch (error) {
        console.error("Failed to delete", error);
      }
    }
  };

  let filteredCandidates = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (sortByExp) {
    filteredCandidates = filteredCandidates.sort((a, b) => b.experience - a.experience);
  }

  return (
    <div>
      <PageHeader 
        title="Candidate List" 
        description="Manage and review all candidates in the system." 
      />

      <div className="glass-card p-4 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or skills..." 
            className="input-field pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <button 
            onClick={() => setSortByExp(!sortByExp)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all ${sortByExp ? 'bg-primary/20 border-primary text-primary' : 'bg-slate-800/50 border-slate-700 hover:bg-slate-700'}`}
          >
            <Filter size={16} />
            <span>Sort by Exp</span>
          </button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : filteredCandidates.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCandidates.map(candidate => (
            <div key={candidate._id} className="glass-card p-6 flex flex-col h-full hover:border-primary/50 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{candidate.name}</h3>
                  <p className="text-sm text-slate-400">{candidate.email}</p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => toggleSave(candidate._id)} className="p-2 hover:bg-slate-700 rounded-full text-slate-300 transition-colors">
                    {candidate.saved ? <BookmarkCheck className="text-primary" size={20} /> : <Bookmark size={20} />}
                  </button>
                  <button onClick={() => handleDelete(candidate._id)} className="p-2 hover:bg-red-500/20 rounded-full text-red-400 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
              
              <div className="mb-4 flex-1">
                <div className="mb-2">
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Experience</span>
                  <p className="text-lg font-medium text-slate-200">{candidate.experience} Years</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1 block">Skills</span>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.slice(0, 5).map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-xs border border-slate-700">
                        {skill}
                      </span>
                    ))}
                    {candidate.skills.length > 5 && (
                      <span className="px-2 py-1 bg-slate-800 text-slate-400 rounded text-xs border border-slate-700">
                        +{candidate.skills.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center text-slate-400">
          No candidates found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default CandidateList;
