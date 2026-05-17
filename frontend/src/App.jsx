import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

import Dashboard from './pages/Dashboard';
import AddCandidate from './pages/AddCandidate';
import CandidateList from './pages/CandidateList';
import JobMatching from './pages/JobMatching';
import AIShortlist from './pages/AIShortlist';
import SavedCandidates from './pages/SavedCandidates';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-candidate" element={<AddCandidate />} />
          <Route path="candidates" element={<CandidateList />} />
          <Route path="match" element={<JobMatching />} />
          <Route path="ai-shortlist" element={<AIShortlist />} />
          <Route path="saved" element={<SavedCandidates />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
