import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import api from '../services/api';
import { Users, BookmarkCheck, Briefcase, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    saved: 0,
    avgExp: 0,
    skillsData: [],
    expData: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/candidates');
        const candidates = res.data;
        
        const total = candidates.length;
        const saved = candidates.filter(c => c.saved).length;
        const avgExp = total > 0 ? (candidates.reduce((acc, c) => acc + c.experience, 0) / total).toFixed(1) : 0;
        
        // Calculate skills distribution
        const skillCounts = {};
        candidates.forEach(c => {
          c.skills.forEach(s => {
            const lowerS = s.toLowerCase();
            skillCounts[lowerS] = (skillCounts[lowerS] || 0) + 1;
          });
        });
        
        const skillsData = Object.entries(skillCounts)
          .map(([name, value]) => ({ name, value }))
          .sort((a, b) => b.value - a.value)
          .slice(0, 5); // top 5 skills

        // Calculate Experience distribution
        const expGroups = { '0-2': 0, '3-5': 0, '6-8': 0, '9+': 0 };
        candidates.forEach(c => {
          if (c.experience <= 2) expGroups['0-2']++;
          else if (c.experience <= 5) expGroups['3-5']++;
          else if (c.experience <= 8) expGroups['6-8']++;
          else expGroups['9+']++;
        });
        
        const expData = Object.entries(expGroups).map(([name, count]) => ({ name, count }));

        setStats({ total, saved, avgExp, skillsData, expData });
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  const COLORS = ['#6366f1', '#ec4899', '#8b5cf6', '#14b8a6', '#f59e0b'];

  if (loading) return <Loader />;

  return (
    <div>
      <PageHeader 
        title="Dashboard overview" 
        description="Welcome to your AI-powered candidate shortlisting dashboard." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="glass-card p-6 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Total Candidates</p>
            <h3 className="text-3xl font-bold text-white">{stats.total}</h3>
          </div>
          <div className="bg-primary/20 p-3 rounded-xl text-primary"><Users size={24} /></div>
        </div>
        <div className="glass-card p-6 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Saved Shortlists</p>
            <h3 className="text-3xl font-bold text-white">{stats.saved}</h3>
          </div>
          <div className="bg-pink-500/20 p-3 rounded-xl text-pink-500"><BookmarkCheck size={24} /></div>
        </div>
        <div className="glass-card p-6 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Avg. Experience (Yrs)</p>
            <h3 className="text-3xl font-bold text-white">{stats.avgExp}</h3>
          </div>
          <div className="bg-purple-500/20 p-3 rounded-xl text-purple-500"><Briefcase size={24} /></div>
        </div>
        <div className="glass-card p-6 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Growth Rate</p>
            <h3 className="text-3xl font-bold text-white">+12%</h3>
          </div>
          <div className="bg-teal-500/20 p-3 rounded-xl text-teal-500"><TrendingUp size={24} /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">Experience Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.expData}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" allowDecimals={false} />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff'}} />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">Top 5 Skills</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.skillsData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.skillsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {stats.skillsData.map((entry, index) => (
              <div key={index} className="flex items-center text-xs text-slate-300">
                <span className="w-3 h-3 rounded-full mr-2" style={{backgroundColor: COLORS[index % COLORS.length]}}></span>
                {entry.name} ({entry.value})
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
