import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import api from '../services/api';
import { BookmarkCheck, Trash2 } from 'lucide-react';

const SavedCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSaved = async () => {
    try {
      const res = await api.get('/saved');
      setCandidates(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSaved();
  }, []);

  const toggleSave = async (id) => {
    try {
      await api.post(`/save/${id}`);
      fetchSaved(); // refresh list
    } catch (error) {
      console.error("Failed to un-save candidate", error);
    }
  };

  return (
    <div>
      <PageHeader 
        title="Saved Candidates" 
        description="Your bookmarked candidates for quick access." 
      />

      {loading ? <Loader /> : candidates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map(candidate => (
            <div key={candidate._id} className="glass-card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{candidate.name}</h3>
                  <p className="text-sm text-slate-400">{candidate.email}</p>
                </div>
                <button onClick={() => toggleSave(candidate._id)} className="text-primary hover:text-white transition-colors">
                  <BookmarkCheck size={24} />
                </button>
              </div>
              <p className="text-slate-300 font-medium mb-2">{candidate.experience} Years Experience</p>
              <div className="flex flex-wrap gap-1">
                {candidate.skills.slice(0, 3).map((skill, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-300 border border-slate-700">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center text-slate-400">
          No saved candidates found. Go to the Candidate List to bookmark some!
        </div>
      )}
    </div>
  );
};

export default SavedCandidates;
