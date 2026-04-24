import React from 'react';
import { Zap } from 'lucide-react';

const OrchestratorLog = ({ logs }) => {
  return (
    <div className="glass-panel" style={{ flex: 1, minHeight: '300px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
        <Zap size={20} color="#06b6d4" />
        <span style={{ fontWeight: 600 }}>AI Orchestrator Live Log</span>
        
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div className="task-queue-pulse"></div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Awaiting Events</span>
        </div>
      </div>
      
      <div className="log-list">
        {logs.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem', fontSize: '0.9rem', fontStyle: 'italic' }}>
            Starting system... No events recorded yet.
          </div>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="log-entry animated-entry" style={{ animationDelay: '0ms' }}>
              <span className="log-time">[{log[0]}]</span>
              <div className="log-content">
                <div className="log-event">
                  New Task: <strong>{log[1]}</strong>
                </div>
                <div>
                  <span className="log-reason">Routed to {log[2]}</span>
                  <span className="routing-reason">Reason: {log[3]}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrchestratorLog;
