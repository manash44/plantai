import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  AreaChart, Area 
} from 'recharts';
import { Activity, Thermometer, Droplets, Sun, Wifi, WifiOff, Battery, Zap } from 'lucide-react';

const generateMockData = () => {
  const data = [];
  let time = new Date();
  time.setHours(time.getHours() - 12); // Start from 12 hours ago

  let temp = 24;
  let moisture = 65;
  let light = 800;

  for (let i = 0; i <= 12; i++) {
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      temperature: temp + (Math.random() * 4 - 2), // 22-26
      moisture: moisture + (Math.random() * 10 - 5), // 60-70
      light: light + (Math.random() * 200 - 100), // 700-900
    });
    time.setHours(time.getHours() + 1);
  }
  return data;
};

const Monitoring = () => {
  const [data, setData] = useState(generateMockData());
  const [activeTab, setActiveTab] = useState('overview');

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prevData => {
        const newData = [...prevData.slice(1)];
        const last = newData[newData.length - 1] || prevData[prevData.length - 1];
        
        const now = new Date();
        newData.push({
          time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          temperature: last.temperature + (Math.random() * 2 - 1),
          moisture: last.moisture + (Math.random() * 4 - 2),
          light: last.light + (Math.random() * 50 - 25),
        });
        return newData;
      });
    }, 5000); // Update every 5 seconds for visual effect
    
    return () => clearInterval(interval);
  }, []);

  const currentValues = data[data.length - 1];

  const devices = [
    { id: 'Node-Alpha', location: 'Zone 1 (Tomatoes)', status: 'online', battery: 92, temp: 24.5, moisture: 65, lastSeen: 'Just now' },
    { id: 'Node-Beta', location: 'Zone 2 (Corn)', status: 'online', battery: 78, temp: 25.1, moisture: 58, lastSeen: 'Just now' },
    { id: 'Node-Gamma', location: 'Zone 3 (Wheat)', status: 'offline', battery: 15, temp: '--', moisture: '--', lastSeen: '2 hours ago' },
  ];

  return (
    <motion.div 
      className="monitoring-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="monitoring-header">
        <div>
          <h2 className="text-gradient">Real-Time Sensor Network</h2>
          <p className="text-muted">Live IoT telemetry and farm environmental conditions.</p>
        </div>
        <div className="status-badge pulse-badge">
          <Activity size={18} />
          <span>System Active</span>
        </div>
      </div>

      <div className="monitoring-tabs">
        <button className={`btn ${activeTab === 'overview' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('overview')}>Overview</button>
        <button className={`btn ${activeTab === 'devices' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('devices')}>Device Management</button>
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="metrics-grid">
            <div className="glass-panel stat-card metric-card">
              <div className="metric-info">
                <h3><Thermometer size={20} /> Temperature</h3>
                <div className="value">{currentValues.temperature.toFixed(1)}°C</div>
                <div className="trend positive">Optimal Range</div>
              </div>
            </div>
            
            <div className="glass-panel stat-card metric-card">
              <div className="metric-info">
                <h3><Droplets size={20} /> Soil Moisture</h3>
                <div className="value">{currentValues.moisture.toFixed(0)}%</div>
                <div className="trend negative">Needs Irrigation Soon</div>
              </div>
            </div>
            
            <div className="glass-panel stat-card metric-card">
              <div className="metric-info">
                <h3><Sun size={20} /> Light Intensity</h3>
                <div className="value">{currentValues.light.toFixed(0)} Lux</div>
                <div className="trend positive">Excellent Exposure</div>
              </div>
            </div>
          </div>

          <div className="charts-container">
            <div className="glass-panel chart-box chart-full">
              <h3>Environmental Trends</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--warning-color)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="var(--warning-color)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="time" stroke="var(--text-muted)" />
                    <YAxis stroke="var(--text-muted)" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'var(--bg-dark)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                      itemStyle={{ color: 'var(--text-main)' }}
                    />
                    <Area type="monotone" dataKey="temperature" stroke="var(--warning-color)" fillOpacity={1} fill="url(#colorTemp)" name="Temp (°C)" />
                    <Area type="monotone" dataKey="moisture" stroke="var(--primary-color)" fillOpacity={1} fill="url(#colorMoisture)" name="Moisture (%)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'devices' && (
        <div className="glass-panel devices-panel">
          <div className="devices-header">
            <h3>Connected Nodes</h3>
            <button className="btn btn-outline"><Zap size={18} /> Add New Node</button>
          </div>
          
          <div className="device-list">
            {devices.map((device, idx) => (
              <div key={idx} className={`device-card ${device.status === 'offline' ? 'device-offline' : ''}`}>
                <div className="device-header">
                  <div className="device-title">
                    {device.status === 'online' ? <Wifi size={24} className="text-success" /> : <WifiOff size={24} className="text-danger" />}
                    <h4>{device.id}</h4>
                  </div>
                  <div className="device-battery">
                    <Battery size={20} className={device.battery < 20 ? "text-danger" : "text-success"} />
                    <span>{device.battery}%</span>
                  </div>
                </div>
                
                <div className="device-body">
                  <div className="detail-row">
                    <span>Location:</span>
                    <strong>{device.location}</strong>
                  </div>
                  <div className="detail-row">
                    <span>Temperature:</span>
                    <strong>{device.temp}°C</strong>
                  </div>
                  <div className="detail-row">
                    <span>Moisture:</span>
                    <strong>{device.moisture}%</strong>
                  </div>
                  <div className="detail-row">
                    <span>Last Seen:</span>
                    <strong className="text-muted">{device.lastSeen}</strong>
                  </div>
                </div>
                
                <div className="device-actions">
                  <button className="btn btn-outline" disabled={device.status === 'offline'}>Reboot Node</button>
                  <button className="btn btn-outline">Check Updates</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Monitoring;
