import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, FolderKanban, Wallet } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import KYCManagement from './pages/KYCManagement';
import Projects from './pages/Projects';
import './index.css';

function Sidebar() {
  const location = useLocation();
  const navItems = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/kyc', label: 'KYC & Members', icon: <Users size={20} /> },
    { path: '/projects', label: 'Projects', icon: <FolderKanban size={20} /> },
    { path: '/finance', label: 'Financials', icon: <Wallet size={20} /> },
  ];

  return (
    <div className="sidebar">
      <h2>CO-OP ADMIN</h2>
      <nav>
        {navItems.map(item => (
          <Link 
            key={item.path} 
            to={item.path}
            className={location.pathname === item.path ? 'active' : ''}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/kyc" element={<KYCManagement />} />
            <Route path="/projects" element={<Projects />} />
            {/* Add Finance component later */}
            <Route path="/finance" element={<div className="page-header"><h1>Financial Ledger</h1><p>Under construction...</p></div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
