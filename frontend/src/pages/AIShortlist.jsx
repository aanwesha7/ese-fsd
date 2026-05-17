import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import api from '../services/api';
import { X, Sparkles, Brain } from 'lucide-react';

const AIShortlist = () => {
  const [formData, setFormData] = useState({
    jobDescription: '',
    minExperience: ''
  });
  const [requiredSkills, setRequiredSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      if (!requiredSkills.includes(skillInput.trim())) {
        setRequiredSkills([...requiredSkills, skillInput.trim()]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setRequiredSkills(requiredSkills.filter(s => s !== skillToRemove));
  };

  const handleAIShortlist = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults([]);

    try {
      const res = await api.post('/ai/shortlist', {
        jobDescription: formData.jobDescription,
        requiredSkills,
        minExperience: Number(formData.minExperience) || 0
      });
      setResults(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to run AI shortlisting");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader 
        title="AI Shortlisting" 
        description="Leverage OpenRouter AI (GPT-5.2) to semantically match candidates against your job requirements." 
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="xl:col-span-1">
          <form onSubmit={handleAIShortlist} className="glass-card p-6 sticky top-6">
            <h3 className="text-xl font-bold mb-4 flex items-center"><Brain className="mr-2 text-primary" size={24} /> Job Requirements</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Required Skills</label>
                <div className="p-2 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {requiredSkills.map((skill, index) => (
                      <span key={index} className="flex items-center px-2 py-1 bg-primary/20 text-primary border border-primary/30 rounded text-xs">
                        {skill}
                        <button type="button" onClick={() => removeSkill(skill)} className="ml-1 hover:text-white">
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                  <input 
                    type="text" 
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleAddSkill}
                    className="w-full bg-transparent outline-none text-sm text-white placeholder-slate-500 px-1"
                    placeholder="Press enter to add..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Minimum Experience</label>
                <input 
                  type="number" 
                  name="minExperience"
                  value={formData.minExperience}
                  onChange={handleChange}
                  min="0"
                  className="input-field" 
                  placeholder="e.g. 2" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Job Description</label>
                <textarea 
                  name="jobDescription"
                  value={formData.jobDescription}
                  onChange={handleChange}
                  className="input-field min-h-[120px]" 
                  placeholder="Paste the full job description here for deep semantic analysis..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                <Sparkles size={18} />
                <span>{loading ? 'Analyzing Profiles...' : 'Run AI Analysis'}</span>
              </button>
              
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>
          </form>
        </div>

        {/* Results Section */}
        <div className="xl:col-span-2 space-y-4">
          {loading ? (
            <div className="glass-card p-12 flex flex-col items-center justify-center">
              <Loader text="AI is reading candidate profiles and computing semantic matches..." />
            </div>
          ) : results.length > 0 ? (
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">AI Recommendations ({results.length})</h3>
              <div className="space-y-4">
                {results.map((res, idx) => (
                  <div key={res.candidate._id || idx} className="glass-card p-6 border-l-4 border-l-primary relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-primary text-white font-bold py-1 px-4 rounded-bl-xl text-lg">
                      {res.aiScore}/100
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-2xl font-bold text-white mb-1">{res.candidate.name}</h4>
                      <p className="text-sm text-slate-400">{res.candidate.experience} Years Exp • {res.candidate.skills.join(', ')}</p>
                    </div>

                    <div className="bg-slate-800/40 p-4 rounded-lg mb-4">
                      <h5 className="font-semibold text-primary mb-1 flex items-center">
                        <Brain size={16} className="mr-1"/> AI Explanation
                      </h5>
                      <p className="text-slate-300 text-sm leading-relaxed">{res.aiExplanation}</p>
                    </div>

                    <div className="bg-slate-800/40 p-4 rounded-lg">
                      <h5 className="font-semibold text-pink-400 mb-1 flex items-center">
                        <Sparkles size={16} className="mr-1"/> Interview Focus
                      </h5>
                      <p className="text-slate-300 text-sm">{res.suggestedInterviewFocus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-card p-12 text-center text-slate-400 flex flex-col items-center">
              <Brain size={48} className="text-slate-600 mb-4 opacity-50" />
              <p className="text-lg">Fill in the requirements and run AI analysis to get semantic shortlisting results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIShortlist;
