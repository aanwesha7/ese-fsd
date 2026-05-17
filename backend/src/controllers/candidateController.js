const Candidate = require('../models/Candidate');

exports.addCandidate = async (req, res) => {
  try {
    const candidate = new Candidate(req.body);
    await candidate.save();
    res.status(201).json(candidate);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!candidate) return res.status(404).json({ error: 'Candidate not found' });
    res.json(candidate);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndDelete(req.params.id);
    if (!candidate) return res.status(404).json({ error: 'Candidate not found' });
    res.json({ message: 'Candidate deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.toggleSaveCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) return res.status(404).json({ error: 'Candidate not found' });
    
    candidate.saved = !candidate.saved;
    await candidate.save();
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSavedCandidates = async (req, res) => {
  try {
    const savedCandidates = await Candidate.find({ saved: true }).sort({ createdAt: -1 });
    res.json(savedCandidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.matchCandidates = async (req, res) => {
  try {
    const { requiredSkills, preferredSkills, minExperience } = req.body;
    const allCandidates = await Candidate.find({ experience: { $gte: minExperience || 0 } });
    
    const reqSkillsLower = (requiredSkills || []).map(s => s.toLowerCase());
    const prefSkillsLower = (preferredSkills || []).map(s => s.toLowerCase());
    
    const matched = allCandidates.map(candidate => {
      const candidateSkills = candidate.skills.map(s => s.toLowerCase());
      
      let reqMatchCount = 0;
      let prefMatchCount = 0;
      let matchedSkills = [];
      
      reqSkillsLower.forEach(skill => {
        if (candidateSkills.includes(skill)) {
          reqMatchCount++;
          matchedSkills.push(skill);
        }
      });
      
      prefSkillsLower.forEach(skill => {
        if (candidateSkills.includes(skill)) {
          prefMatchCount++;
          matchedSkills.push(skill);
        }
      });
      
      const reqScore = reqSkillsLower.length > 0 ? (reqMatchCount / reqSkillsLower.length) * 80 : 80;
      const prefScore = prefSkillsLower.length > 0 ? (prefMatchCount / prefSkillsLower.length) * 20 : 0;
      
      const totalScore = reqScore + prefScore;
      
      let ranking = "Low Match";
      if (totalScore >= 80) ranking = "High Match";
      else if (totalScore >= 50) ranking = "Medium Match";
      
      return {
        candidate,
        matchScore: Math.round(totalScore),
        matchedSkills,
        ranking
      };
    });
    
    matched.sort((a, b) => b.matchScore - a.matchScore);
    
    res.json(matched);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
