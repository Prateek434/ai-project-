import { useState, useEffect, useRef } from 'react';
import { Network, Server, Cpu, Activity, Zap, Database, Globe } from 'lucide-react';
import NetworkMap from './components/NetworkMap';
import MetricsPanel from './components/MetricsPanel';
import OrchestratorLog from './components/OrchestratorLog';
import './index.css';

// Simulation Constants
const EDGE_NODES = [
  { id: 'e1', name: 'Edge Node 1 (East)', type: 'edge', capacity: 100, x: 20, y: 30 },
  { id: 'e2', name: 'Edge Node 2 (West)', type: 'edge', capacity: 120, x: 20, y: 70 },
  { id: 'e3', name: 'Edge Node 3 (North)', type: 'edge', capacity: 80, x: 80, y: 20 },
  { id: 'e4', name: 'Edge Node 4 (South)', type: 'edge', capacity: 150, x: 80, y: 80 },
];
const CLOUD_CORE = { id: 'c1', name: 'Central Cloud Core', type: 'cloud', capacity: 1000, x: 50, y: 50 };

const TASK_TYPES = [
  { type: 'IoT Sensor Data', compute: 5, latencyReq: 'low', priority: 'high' },
  { type: 'Video Analytics', compute: 30, latencyReq: 'low', priority: 'medium' },
  { type: 'ML Model Training', compute: 80, latencyReq: 'high', priority: 'low' },
  { type: 'Batch Data Sync', compute: 15, latencyReq: 'high', priority: 'medium' },
  { type: 'Real-time Controls', compute: 10, latencyReq: 'critical', priority: 'high' },
];

function App() {
  const [nodes, setNodes] = useState([...EDGE_NODES, CLOUD_CORE].map(n => ({ ...n, load: 0, activeTasks: 0 })));
  const [logs, setLogs] = useState([]);
  const [systemStats, setSystemStats] = useState({ totalTasks: 0, cloudRouted: 0, edgeRouted: 0, energySaved: 0 });
  const [activePackets, setActivePackets] = useState([]);
  const [isSimulating, setIsSimulating] = useState(true);
  
  const packetIdCounter = useRef(0);

  // Simulation Tick
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      // 1. Randomly generate a new task
      if (Math.random() > 0.3) {
        const randomTaskType = TASK_TYPES[Math.floor(Math.random() * TASK_TYPES.length)];
        handleNewTask(randomTaskType);
      }

      // 2. Decrease load (simulate task completion)
      setNodes(prev => prev.map(node => {
        const newLoad = Math.max(0, node.load - (node.type === 'cloud' ? 20 : 5));
        return { ...node, load: newLoad };
      }));
    }, 1500);

    return () => clearInterval(interval);
  }, [isSimulating, nodes]);

  // AI Orchestration Logic
  const handleNewTask = (task) => {
    // Determine target based on AI constraints
    let targetNode = null;
    let routingReason = "";

    // Sort edge nodes by least load
    const edgeNodesAvailable = nodes.filter(n => n.type === 'edge').sort((a, b) => a.load - b.load);
    const bestEdge = edgeNodesAvailable[0];
    const cloudNode = nodes.find(n => n.type === 'cloud');

    // Rule 1: If it requires low latency, force it to edge unless edge is overloaded (>90%)
    if (task.latencyReq === 'low' || task.latencyReq === 'critical') {
      if (bestEdge && bestEdge.load < bestEdge.capacity * 0.9) {
        targetNode = bestEdge;
        routingReason = `Latency imperative (${task.latencyReq}). Routed to closest Edge.`;
      } else {
        targetNode = cloudNode;
        routingReason = `Edge threshold exceeded. Fallback to Cloud Core.`;
      }
    } 
    // Rule 2: Heavy compute goes to cloud
    else if (task.compute > 40) {
      targetNode = cloudNode;
      routingReason = `Heavy compute workload (${task.compute} units). Offloaded to Cloud.`;
    }
    // Rule 3: Balance by current load
    else {
      if (bestEdge.load < 30) {
        targetNode = bestEdge;
        routingReason = `Edge capacity available. Saving bandwidth.`;
      } else {
        targetNode = cloudNode;
        routingReason = `Distributing optimal load to Cloud Core.`;
      }
    }

    if (!targetNode) return;

    // Apply Task Load
    setNodes(prev => prev.map(n => 
      n.id === targetNode.id ? { ...n, load: Math.min(n.capacity, n.load + task.compute), activeTasks: n.activeTasks + 1 } : n
    ));

    // Update Stats
    setSystemStats(prev => ({
      totalTasks: prev.totalTasks + 1,
      cloudRouted: targetNode.type === 'cloud' ? prev.cloudRouted + 1 : prev.cloudRouted,
      edgeRouted: targetNode.type === 'edge' ? prev.edgeRouted + 1 : prev.edgeRouted,
      energySaved: targetNode.type === 'edge' ? prev.energySaved + 1.2 : prev.energySaved
    }));

    // Generate Packet Animation from random edge to target (if target is cloud) or center to edge
    const pId = packetIdCounter.current++;
    const startPoint = targetNode.type === 'cloud' ? EDGE_NODES[Math.floor(Math.random() * EDGE_NODES.length)] : CLOUD_CORE;
    
    setActivePackets(prev => [...prev, {
      id: pId,
      source: startPoint,
      target: targetNode,
      type: targetNode.type
    }]);

    // Remove packet after animation time
    setTimeout(() => {
      setActivePackets(prev => prev.filter(p => p.id !== pId));
    }, 1000);

    // Add to Logs
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [[timestamp, task.type, targetNode.name, routingReason], ...prev].slice(0, 50));
  };

  return (
    <div className="app-container">
      <div className="header-container">
        <div className="header-title">
          <Activity size={32} color="#06b6d4" />
          <span>AI Edge Computing Orchestrator</span>
        </div>
        <button onClick={() => setIsSimulating(!isSimulating)}>
          {isSimulating ? 'Pause Simulation' : 'Resume Simulation'}
        </button>
      </div>

      <div className="sidebar">
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
            <Globe size={20} color="#06b6d4" />
            <span style={{ fontWeight: 600 }}>System Overview</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="stat-box">
              <span className="stat-label">Total Tasks</span>
              <span className="stat-value">{systemStats.totalTasks}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Edge Tasks</span>
              <span className="stat-value" style={{ color: 'var(--accent-cyan)' }}>{systemStats.edgeRouted}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Cloud Tasks</span>
              <span className="stat-value" style={{ color: 'var(--accent-blue)' }}>{systemStats.cloudRouted}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Bandwidth Saved</span>
              <span className="stat-value" style={{ color: 'var(--success)' }}>{systemStats.energySaved.toFixed(1)} GB</span>
            </div>
          </div>
        </div>

        <MetricsPanel nodes={nodes} />
      </div>

      <div className="main-content">
        <div className="glass-panel" style={{ padding: '0' }}>
          <NetworkMap nodes={nodes} packets={activePackets} />
        </div>

        <OrchestratorLog logs={logs} />
      </div>
    </div>
  );
}

export default App;
