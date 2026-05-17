import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Briefcase, BrainCircuit, Bookmark } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Add Candidate', path: '/add-candidate', icon: <UserPlus size={20} /> },
    { name: 'Candidates', path: '/candidates', icon: <Users size={20} /> },
    { name: 'Job Match', path: '/match', icon: <Briefcase size={20} /> },
    { name: 'AI Shortlist', path: '/ai-shortlist', icon: <BrainCircuit size={20} /> },
    { name: 'Saved', path: '/saved', icon: <Bookmark size={20} /> },
  ];

  return (
    <aside className="w-64 bg-darkPanel border-r border-slate-800 h-screen hidden md:flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold bg-hero-gradient bg-clip-text text-transparent">AI Recruiter</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-primary/10 text-primary border border-primary/20 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-800 text-sm text-slate-500 text-center">
        &copy; 2026 AI Recruiter
      </div>
    </aside>
  );
};

const MainLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-darkNavy text-slate-200">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 border-b border-slate-800 bg-darkPanel/50 backdrop-blur-sm flex items-center justify-between px-8 md:hidden">
            <h1 className="text-xl font-bold bg-hero-gradient bg-clip-text text-transparent">AI Recruiter</h1>
            {/* Mobile menu button could go here */}
        </header>
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-darkNavy to-darkNavy">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
