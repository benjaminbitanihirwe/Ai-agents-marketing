"use client";

import { useState, useEffect } from 'react';
import { Play, Activity, Target, Shield, Mail, Zap, TrendingUp, Presentation, Megaphone, Users, Search, MessageSquareWarning } from 'lucide-react'; // Warning: lucide icon fallback if needed

// Note: Lucide icons are used. We use standard ones.
const agents = [
  { id: 1, name: "Content Creation Agent", icon: "✨", status: "Active", progress: 65, role: "Generates multimodal content" },
  { id: 2, name: "Social Media Manager", icon: "📱", status: "Idle", progress: 0, role: "Schedules posts & engages" },
  { id: 3, name: "Lead Generation", icon: "🎯", status: "Active", progress: 82, role: "Scores leads & nurtures" },
  { id: 4, name: "SEO & Growth", icon: "🔍", status: "Active", progress: 45, role: "Analyzes search trends" },
  { id: 5, name: "Analytics & Insights", icon: "📈", status: "Active", progress: 99, role: "Pulls metrics & predictive ROI" },
  { id: 6, name: "Email Marketing", icon: "✉️", status: "Idle", progress: 0, role: "Hyper-personalized drips" },
  { id: 7, name: "Advertising", icon: "💰", status: "Active", progress: 30, role: "Continuous bid optimization" },
  { id: 8, name: "Brand Compliance", icon: "🛡️", status: "Idle", progress: 0, role: "Gatekeeper & legal checks" },
  { id: 9, name: "Crisis & Reputation", icon: "🚨", status: "Monitoring", progress: 100, role: "Sentiment analysis" },
];

export default function Dashboard() {
  const [command, setCommand] = useState("");
  const [activities, setActivities] = useState([
    { id: 1, time: "Just now", title: "Allocated budget to Meta Ads", desc: "Advertising Agent shifted $5k from Google to Meta due to lower CPC." },
    { id: 2, time: "2m ago", title: "A/B Test Created", desc: "Orchestrator provisioned 3 new landing page variants for Q3 Launch." },
    { id: 3, time: "15m ago", title: "Content Generated", desc: "Content Agent produced 5 LinkedIn posts based on latest Whitepaper." }
  ]);

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;
    
    const userCmd = command;
    setCommand("");

    // Add loading activity
    const loadingActivity = {
      id: Date.now(),
      time: "Just now",
      title: "Orchestrator Command Received",
      desc: `Processing intent: "${userCmd}" -> Routing to appropriate agents...`
    };
    
    setActivities(prev => [loadingActivity, ...prev]);
    
    try {
      const res = await fetch('/api/swarm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: userCmd })
      });
      const data = await res.json();
      
      const successActivity = {
        id: Date.now() + 1,
        time: "Just now",
        title: "Swarm Execution Complete",
        desc: `Completed tasks: ${data.output?.summary || "Action ran successfully."}`
      };
      
      setActivities(prev => [successActivity, ...prev]);
    } catch (error) {
      setActivities(prev => [{
        id: Date.now() + 1,
        time: "Just now",
        title: "Execution Error",
        desc: "Failed to connect to the Swarm."
      }, ...prev]);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }} />
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Swarm<span style={{color: 'var(--accent-secondary)'}}>OS</span></h2>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {['Dashboard', 'Campaigns', 'Agent Network', 'Analytics', 'Settings'].map((item, i) => (
            <a key={i} href="#" style={{
              padding: '12px 16px',
              borderRadius: '8px',
              color: i === 0 ? '#fff' : 'var(--text-secondary)',
              background: i === 0 ? 'rgba(255,255,255,0.05)' : 'transparent',
              textDecoration: 'none',
              fontWeight: i === 0 ? 600 : 500,
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              {item}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <div className="dashboard-title">
            <h1>Campaign Orchestrator</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>Global marketing nervous system active. 6/9 agents running.</p>
          </div>
          <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
             <button style={{ background: 'transparent', border: '1px solid var(--border-color)', color: '#fff', padding: '8px 16px', borderRadius: 20, cursor: 'pointer' }}>
               Approval Queue (0)
             </button>
             <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#333' }}></div>
          </div>
        </header>

        {/* Command Input */}
        <form onSubmit={handleCommand} className="command-box">
          <div className="command-box-inner">
            <span style={{ fontSize: 24 }}>⚡</span>
            <input 
              type="text" 
              className="command-input"
              placeholder="E.g. 'Launch a Q3 product launch campaign directed to enterprise IT managers'"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
            />
            <button type="submit" className="command-button">
              Execute Strategy
            </button>
          </div>
        </form>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card glass-panel">
            <span className="stat-label">Active Campaigns</span>
            <span className="stat-value">12</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-label">Total Spend (Live)</span>
            <span className="stat-value">$42,500</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-label">Est. ROI</span>
            <span className="stat-value" style={{ color: 'var(--accent-tertiary)' }}>+245%</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-label">Leads Generated</span>
            <span className="stat-value">1,204</span>
          </div>
        </div>

        <h2 style={{ fontSize: 20, marginBottom: 24, fontWeight: 600 }}>Agent Swarm Status</h2>
        
        {/* Agents Grid */}
        <div className="agents-grid">
          {agents.map(agent => (
            <div key={agent.id} className="agent-card">
              <div className="agent-header">
                <div className="agent-icon" style={agent.status === 'Idle' ? { filter: 'grayscale(1)', opacity: 0.5 } : {}}>
                  {agent.icon}
                </div>
                <div className="agent-info">
                  <h3>{agent.name}</h3>
                  <div className={`agent-status ${agent.status === 'Idle' ? 'status-idle' : ''}`}>
                    {agent.status}
                  </div>
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 12 }}>
                {agent.role}
              </p>
              <div className="agent-progress">
                <div 
                  className="progress-bar" 
                  style={{ width: `${agent.progress}%`, background: agent.status === 'Idle' ? 'transparent' : '' }}
                />
              </div>
              {agent.status !== 'Idle' && (
                <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 8, textAlign: 'right' }}>
                  {agent.progress}% processing
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Activity Log */}
        <div className="recent-activity">
          <h2 style={{ fontSize: 20, fontWeight: 600 }}>Real-time Swarm Log</h2>
          <div className="activity-list">
            {activities.map(activity => (
              <div key={activity.id} className="activity-item glass-panel">
                <div className="activity-time">{activity.time}</div>
                <div className="activity-content">
                  <div className="activity-title">{activity.title}</div>
                  <div className="activity-desc">{activity.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
