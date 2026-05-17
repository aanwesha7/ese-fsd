import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import api from '../services/api';
import { X, Search } from 'lucide-react';

const JobMatching = () => {
  const [formData, setFormData] = useState({ minExperience: '' });
  const [requiredSkills, setRequiredSkills] = useState([]);
  const [preferredSkills, setPreferredSkills] = useState([]);
  
  const [reqInput, setReqInput] = useState('');
  const [prefInput, setPrefInput] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const handleAddSkill = (e, type) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      e.preventDefault();
      const val = e.target.value.trim();
      if (type === 'req' && !requiredSkills.includes(val)) {
        setRequiredSkills([...requiredSkills, val]);
        setReqInput('');
      } else if (type === 'pref' && !preferredSkills.includes(val)) {
        setPreferredSkills([...preferredSkills, val]);
        setPrefInput('');
      }
    }
  };

  const removeSkill = (skill, type) => {
    if (type === 'req') setRequiredSkills(requiredSkills.filter(s => s !== skill));
    else setPreferredSkills(preferredSkills.filter(s => s !== skill));
  };

  const handleMatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/match', {
        requiredSkills,
        preferredSkills,
        minExperience: Number(formData.minExperience) || 0
      });
      setResults(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader 
        title="Basic Job Matching" 
        description="Find candidates based on basic skill overlap and experience requirements." 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleMatch} className="glass-card p-6 lg:col-span-1 h-fit">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Required Skills</label>
              <div className="p-2 bg-slate-800/50 border border-slate-700 rounded-lg">
                <div className="flex flex-wrap gap-2 mb-2">
                  {requiredSkills.map(skill => (
                    <span key={skill} className="flex items-center px-2 py-1 bg-red-900/40 text-red-400 border border-red-800 rounded text-xs">
                      {skill} <button type="button" onClick={() => removeSkill(skill, 'req')} className="ml-1"><X size={12}/></button>
                    </span>
                  ))}
                </div>
                <input type="text" value={reqInput} onChange={e => setReqInput(e.target.value)} onKeyDown={e => handleAddSkill(e, 'req')} className="w-full bg-transparent outline-none text-sm" placeholder="Add required skill..." />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Preferred Skills</label>
              <div className="p-2 bg-slate-800/50 border border-slate-700 rounded-lg">
                <div className="flex flex-wrap gap-2 mb-2">
                  {preferredSkills.map(skill => (
                    <span key={skill} className="flex items-center px-2 py-1 bg-blue-900/40 text-blue-400 border border-blue-800 rounded text-xs">
                      {skill} <button type="button" onClick={() => removeSkill(skill, 'pref')} className="ml-1"><X size={12}/></button>
                    </span>
                  ))}
                </div>
                <input type="text" value={prefInput} onChange={e => setPrefInput(e.target.value)} onKeyDown={e => handleAddSkill(e, 'pref')} className="w-full bg-transparent outline-none text-sm" placeholder="Add preferred skill..." />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Min Experience (Yrs)</label>
              <input type="number" className="input-field" value={formData.minExperience} onChange={e => setFormData({minExperience: e.target.value})} placeholder="0" />
            </div>

            <button type="submit" className="btn-primary w-full flex items-center justify-center space-x-2">
              <Search size={18} /> <span>Find Matches</span>
            </button>
          </div>
        </form>

        <div className="lg:col-span-2">
          {loading ? <Loader /> : results.length > 0 ? (
            <div className="space-y-4">
              {results.map((res, i) => (
                <div key={i} className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between border-l-4" style={{borderLeftColor: res.ranking === 'High Match' ? '#22c55e' : res.ranking === 'Medium Match' ? '#eab308' : '#ef4444'}}>
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center">
                      {res.candidate.name}
                      <span className={`ml-3 text-xs px-2 py-1 rounded-full ${res.ranking === 'High Match' ? 'bg-green-900/30 text-green-400' : res.ranking === 'Medium Match' ? 'bg-yellow-900/30 text-yellow-400' : 'bg-red-900/30 text-red-400'}`}>
                        {res.ranking}
                      </span>
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">{res.candidate.experience} Years • {res.candidate.email}</p>
                    <div className="mt-3">
                      <span className="text-xs text-slate-500 uppercase font-semibold">Matched Skills: </span>
                      <span className="text-slate-300 text-sm">{res.matchedSkills.join(', ') || 'None'}</span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 text-center">
                    <div className="text-3xl font-bold text-white">{res.matchScore}%</div>
                    <div className="text-xs text-slate-500">Match Score</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center text-slate-400">
              Run a match to see candidates here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobMatching;
