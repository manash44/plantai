import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Droplets, Thermometer, Wind, Sprout, ShieldAlert, Zap, Loader2, CheckCircle, X } from 'lucide-react';

const initialData = [
  { name: 'Mon', health: 82 },
  { name: 'Tue', health: 85 },
  { name: 'Wed', health: 84 },
  { name: 'Thu', health: 88 },
  { name: 'Fri', health: 89 },
  { name: 'Sat', health: 92 },
  { name: 'Sun', health: 94 },
];

const StatCard = ({ icon: Icon, title, value, iconClass, delay }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay }}
    className="glass-panel stat-card"
  >
    <div className="stat-info">
      <h3>{title}</h3>
      <div className="value">{value}</div>
    </div>
    <div className={`stat-icon ${iconClass}`}>
      <Icon size={24} />
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [data, setData] = useState(initialData);
  const [riskState, setRiskState] = useState('pending'); // pending, loading, resolved
  
  // Real-time telemetry simulation
  const [stats, setStats] = useState({
    health: 94,
    moisture: 45,
    temp: 28.2,
    humidity: 62
  });

  const [alerts, setAlerts] = useState([
    { id: 1, title: 'Low Moisture', desc: 'Zone B requires irrigation in the next 12 hours.', type: 'warning' },
    { id: 2, title: 'Treatment Complete', desc: 'Nitrogen application applied to Zone A successfully.', type: 'success' },
    { id: 3, title: 'Weather Update', desc: 'Rain expected tomorrow. Adjust irrigation schedule.', type: 'primary' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        health: Math.min(100, Math.max(80, prev.health + (Math.random() * 2 - 1))),
        moisture: Math.max(0, prev.moisture + (Math.random() * 2 - 1)),
        temp: prev.temp + (Math.random() * 0.4 - 0.2),
        humidity: prev.humidity + (Math.random() * 2 - 1)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleResolveRisk = () => {
    setRiskState('loading');
    setTimeout(() => {
      setRiskState('resolved');
      // Add a success alert
      setAlerts(prev => [
        { id: Date.now(), title: 'Risk Mitigated', desc: 'Pre-emptive action applied to prevent Powdery Mildew.', type: 'success' },
        ...prev
      ]);
    }, 2000);
  };

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  return (
    <div className="dashboard-grid">
      <div className="grid-col-12" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <StatCard icon={Sprout} title="Overall Health" value={`${stats.health.toFixed(1)}%`} iconClass="icon-success" delay={0.1} />
        <StatCard icon={Droplets} title="Soil Moisture" value={`${stats.moisture.toFixed(1)}%`} iconClass="icon-primary" delay={0.2} />
        <StatCard icon={Thermometer} title="Temperature" value={`${stats.temp.toFixed(1)}°C`} iconClass="icon-warning" delay={0.3} />
        <StatCard icon={Wind} title="Humidity" value={`${stats.humidity.toFixed(1)}%`} iconClass="icon-primary" delay={0.4} />
      </div>

      <AnimatePresence mode="wait">
        {riskState !== 'resolved' ? (
          <motion.div 
            key="high-risk"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, height: 0, margin: 0, padding: 0 }}
            transition={{ delay: 0.45 }}
            className="glass-panel grid-col-12"
            style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(90deg, rgba(255,71,87,0.05) 0%, rgba(30,41,59,0.5) 100%)', borderLeft: '4px solid var(--danger-color)', position: 'relative', overflow: 'hidden', marginBottom: '1.5rem' }}
          >
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05 }}>
               <ShieldAlert size={150} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', zIndex: 1, flex: 1 }}>
               <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255, 71, 87, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                 <ShieldAlert color="var(--danger-color)" size={32} />
               </div>
               <div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                   <h3 style={{ fontSize: '1.4rem', margin: 0 }}>Future Crop Risk Score</h3>
                   <span style={{ padding: '4px 10px', background: 'var(--danger-color)', color: '#fff', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>HIGH RISK - 78%</span>
                 </div>
                 <p style={{ color: 'var(--text-muted)', margin: 0 }}>AI predictive model indicates a high likelihood of <strong>Powdery Mildew</strong> forming in the next <span style={{ color: 'var(--text-main)' }}>5–7 days</span> based on rising humidity and historical soil data.</p>
               </div>
            </div>
            <div style={{ zIndex: 1, marginLeft: '1rem' }}>
               <button 
                 className="btn" 
                 disabled={riskState === 'loading'}
                 onClick={handleResolveRisk}
                 style={{ 
                   background: riskState === 'loading' ? 'transparent' : 'rgba(255, 71, 87, 0.1)', 
                   color: riskState === 'loading' ? 'var(--text-muted)' : 'var(--danger-color)', 
                   border: riskState === 'loading' ? '1px solid var(--text-muted)' : '1px solid var(--danger-color)',
                   minWidth: '180px',
                   justifyContent: 'center'
                 }}
               >
                 {riskState === 'loading' ? (
                   <><Loader2 size={16} style={{ animation: 'spin 1.5s linear infinite' }} /> Processing...</>
                 ) : (
                   <><Zap size={16} /> Pre-emptive Action</>
                 )}
               </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="resolved"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel grid-col-12"
            style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(46, 213, 115, 0.05)', borderLeft: '4px solid var(--success-color)', marginBottom: '1.5rem' }}
          >
            <CheckCircle color="var(--success-color)" size={28} />
            <div>
              <h3 style={{ fontSize: '1.2rem', margin: '0 0 0.2rem 0', color: 'var(--success-color)' }}>Risk Mitigated</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem' }}>Pre-emptive fungicidal treatment initialized. Monitoring environment for changes.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-panel grid-col-8" 
        style={{ padding: '2rem' }}
      >
        <h3 style={{ marginBottom: '1.5rem' }}>Crop Health Trend</h3>
        <div style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--success-color)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--success-color)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" domain={[60, 100]} />
              <Tooltip 
                contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--success-color)' }}
              />
              <Area type="monotone" dataKey="health" stroke="var(--success-color)" fillOpacity={1} fill="url(#colorHealth)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-panel grid-col-4"
        style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
      >
        <h3 style={{ marginBottom: '1.5rem' }}>Recent Alerts</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, overflowY: 'auto' }}>
          <AnimatePresence>
            {alerts.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>
                No active alerts.
              </motion.div>
            )}
            {alerts.map(alert => (
              <motion.div 
                key={alert.id}
                initial={{ opacity: 0, x: 20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: 50, height: 0, margin: 0 }}
                style={{ 
                  padding: '1rem', 
                  position: 'relative',
                  background: `rgba(${alert.type === 'warning' ? '255, 165, 2' : alert.type === 'success' ? '46, 213, 115' : '0, 210, 255'}, 0.1)`, 
                  borderLeft: `4px solid var(--${alert.type}-color)`, 
                  borderRadius: '8px',
                  marginBottom: '1rem'
                }}
              >
                <button 
                  onClick={() => removeAlert(alert.id)}
                  style={{ position: 'absolute', top: '8px', right: '8px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  <X size={16} />
                </button>
                <h4 style={{ color: `var(--${alert.type}-color)`, marginBottom: '4px' }}>{alert.title}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{alert.desc}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
