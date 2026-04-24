import React from 'react';
import { Cpu, Server, Activity } from 'lucide-react';

const MetricsPanel = ({ nodes }) => {
  return (
    <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Activity size={20} color="#3b82f6" />
        <span style={{ fontWeight: 600 }}>Node Telemetry</span>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', paddingRight: '4px' }}>
        {nodes.map(node => {
          const loadPercent = Math.min(100, Math.round((node.load / node.capacity) * 100));
          const isHigh = loadPercent > 80;
          
          return (
            <div key={node.id} className="node-card">
              <div className="node-card-header">
                <div className="node-title">
                  {node.type === 'cloud' ? <Server size={14} /> : <Cpu size={14} />}
                  {node.name}
                </div>
                <div className={`node-type-badge ${node.type === 'cloud' ? 'badge-cloud' : 'badge-edge'}`}>
                  {node.type}
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>Compute Load</span>
                <span style={{ color: isHigh ? 'var(--danger)' : 'var(--text-primary)', fontWeight: 600 }}>{loadPercent}%</span>
              </div>
              
              <div className="progress-bar-bg">
                <div 
                  className={`progress-bar-fill ${isHigh ? 'progress-high' : ''}`} 
                  style={{ width: `${loadPercent}%` }} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: '0.3rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Active Tasks: <span style={{ color: 'var(--text-primary)'}}>{node.activeTasks}</span></span>
                <span style={{ color: 'var(--text-secondary)' }}>Cap: {node.capacity}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MetricsPanel;
