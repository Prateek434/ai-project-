import React from 'react';
import { Cloud, Server, Database, Activity } from 'lucide-react';

const NetworkMap = ({ nodes, packets }) => {
  return (
    <div className="network-map">
      <div style={{ position: 'absolute', top: '15px', left: '20px', zIndex: 10 }}>
        <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={16} color="var(--accent-cyan)" /> Live Topography
        </h3>
      </div>
      
      {/* Edges / Lines representing connections */}
      <svg className="network-lines">
        {nodes.filter(n => n.type === 'edge').map((node, i) => {
          const cloud = nodes.find(n => n.type === 'cloud');
          if(!cloud) return null;
          return (
            <line 
              key={`line-${i}`}
              x1={`${node.x}%`} y1={`${node.y}%`}
              x2={`${cloud.x}%`} y2={`${cloud.y}%`}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          );
        })}
      </svg>

      {/* Nodes */}
      {nodes.map(node => {
        const isCloud = node.type === 'cloud';
        const loadPercent = Math.min(100, Math.round((node.load / node.capacity) * 100));
        
        return (
          <div key={node.id} className="network-node-dot" style={{ left: `${node.x}%`, top: `${node.y}%` }}>
            <div className={`node-icon-wrapper ${isCloud ? 'node-icon-cloud' : 'node-icon-edge'}`}>
              {isCloud ? <Cloud size={32} color="#3b82f6" /> : <Server size={20} color="#06b6d4" />}
            </div>
            <div className="node-label">
              {node.name.split(' ')[0]} {node.name.split(' ')[1]}
            </div>
            <div style={{ position: 'absolute', top: '-25px', fontSize: '0.7rem', fontWeight: 700, color: loadPercent > 80 ? 'var(--danger)' : 'var(--success)' }}>
              {loadPercent}% LOAD
            </div>
          </div>
        );
      })}

      {/* Active Packet Animations */}
      {packets.map(packet => {
        // Calculate mid-point and direction (simplified linear interpolation simulation)
        // We will use CSS variables for start/end positions and a CSS keyframe for animation
        const isToCloud = packet.type === 'cloud';
        
        const style = {
          '--start-x': `${packet.source.x}%`,
          '--start-y': `${packet.source.y}%`,
          '--end-x': `${packet.target.x}%`,
          '--end-y': `${packet.target.y}%`,
          color: isToCloud ? '#3b82f6' : '#06b6d4',
          left: `${packet.source.x}%`,
          top: `${packet.source.y}%`,
          transition: 'all 1s ease-in-out',
          transform: `translate(calc(${packet.target.x - packet.source.x}vw * 0.01), calc(${packet.target.y - packet.source.y}vh * 0.01))`
        };

        // For simplicity in React, we'll just render it at the start, then immediately update its style to the target
        // A better approach is to use inline keyframes or just react spring, but we'll use a hack with useEffect if needed,
        // Actually, easiest is to use CSS transitions. By setting it to start, then on next render setting to end.
        // We'll just define keyframes dynamically or use a fixed animation if possible.
        // Given we lack external animation library, we will rely on absolute positioning.
        
        return (
          <svg key={packet.id} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
             <circle r="4" fill={isToCloud ? '#3b82f6' : '#06b6d4'} style={{ filter: 'drop-shadow(0 0 4px currentColor)' }}>
               <animateMotion
                  dur="1s"
                  repeatCount="1"
                  path={`M ${packet.source.x * window.innerWidth / 100} ${packet.source.y * 350 / 100} L ${packet.target.x * window.innerWidth / 100} ${packet.target.y * 350 / 100}`}
               />
               <animate attributeName="opacity" values="1;0" dur="1s" repeatCount="1" />
             </circle>
          </svg>
        );
      })}
    </div>
  );
};

export default NetworkMap;
