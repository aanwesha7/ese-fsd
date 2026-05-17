import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import api from '../services/api';
import { X } from 'lucide-react';

const AddCandidate = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experience: '',
    bio: ''
  });
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (skills.length === 0) {
      setMessage({ type: 'error', text: 'Please add at least one skill.' });
      return;
    }

    setLoading(true);
    try {
      await api.post('/candidates', {
        ...formData,
        experience: Number(formData.experience),
        skills
      });
      setMessage({ type: 'success', text: 'Candidate added successfully!' });
      setFormData({ name: '', email: '', experience: '', bio: '' });
      setSkills([]);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.error || 'Failed to add candidate.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader 
        title="Add Candidate" 
        description="Enter the candidate's details and skills to add them to the system." 
      />

      {message.text && (
        <div className={`p-4 rounded-lg mb-6 ${message.type === 'success' ? 'bg-green-900/30 text-green-400 border border-green-800' : 'bg-red-900/30 text-red-400 border border-red-800'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Full Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input-field" 
              placeholder="e.g. Rahul Sharma" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="input-field" 
              placeholder="e.g. rahul@example.com" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Skills (Press Enter to add)</label>
          <div className="p-2 bg-slate-800/50 border border-slate-700 rounded-lg focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
            <div className="flex flex-wrap gap-2 mb-2">
              {skills.map((skill, index) => (
                <span key={index} className="flex items-center px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="ml-2 hover:text-white transition-colors">
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
            <input 
              type="text" 
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleAddSkill}
              className="w-full bg-transparent outline-none text-white placeholder-slate-500 px-2"
              placeholder={skills.length === 0 ? "e.g. React, Node.js..." : "Add more skills..."}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Experience (Years)</label>
          <input 
            type="number" 
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
            min="0"
            step="0.1"
            className="input-field" 
            placeholder="e.g. 2.5" 
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Projects / Bio</label>
          <textarea 
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            className="input-field min-h-[120px] resize-y" 
            placeholder="Briefly describe the candidate's background and projects..."
          ></textarea>
        </div>

        <div className="pt-4 flex justify-end">
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full md:w-auto px-8"
          >
            {loading ? 'Saving...' : 'Add Candidate'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCandidate;
