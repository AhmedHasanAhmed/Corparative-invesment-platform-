import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const Projects = () => {
  const [projects] = useState([
    { id: '1', title: 'Mogadishu Real Estate Phase 1', target: 200000, invested: 150000, status: 'Open', roi: '15%' },
    { id: '2', title: 'Solar Energy Farm - Hargeisa', target: 50000, invested: 50000, status: 'Completed', roi: '22%' },
    { id: '3', title: 'Agricultural Tech Fund', target: 100000, invested: 25000, status: 'Open', roi: '18%' },
  ]);

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Investment Projects</h1>
          <p className="text-secondary">Create and manage cooperative investment projects.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> Create Project
        </button>
      </div>

      <div className="stat-grid">
        {projects.map(project => {
          const progress = (project.invested / project.target) * 100;
          return (
            <div key={project.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{ fontSize: '1.1rem', margin: 0, paddingRight: '1rem' }}>{project.title}</h3>
                <span className={`badge badge-${project.status === 'Open' ? 'pending' : 'approved'}`}>{project.status}</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <span>Target: ${project.target.toLocaleString()}</span>
                <span style={{ color: 'var(--success)' }}>ROI: {project.roi}</span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                  <span>Funded</span>
                  <span>{progress.toFixed(0)}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'var(--surface-border)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary-color)' }}></div>
                </div>
                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                  ${project.invested.toLocaleString()} Raised
                </div>
              </div>

              <button className="btn" style={{ width: '100%', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', color: 'white', marginTop: 'auto' }}>
                Manage Project
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
