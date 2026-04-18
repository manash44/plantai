import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, CloudRain, Droplets, MapPin, Cloud, Info, Check, Loader2 } from 'lucide-react';

const Recommendations = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Adjust Irrigation (Zone B)',
      description: 'Soil moisture has dropped below 40%. Weather forecast predicts no rain for the next 4 days. Increase drip fertigation cycle by 20 mins.',
      icon: <Droplets color="var(--primary-color)" />,
      iconBg: 'rgba(0, 210, 255, 0.1)',
      type: 'auto',
      status: 'pending' // pending, loading, completed
    },
    {
      id: 2,
      title: 'Pre-emptive Pest Control',
      description: 'Humidity levels combined with current temperature match the risk profile for Aphid infestation. Apply neem oil spray preventatively this evening.',
      icon: <Info color="var(--warning-color)" />,
      iconBg: 'rgba(255, 165, 2, 0.1)',
      titleColor: 'var(--warning-color)',
      type: 'manual',
      status: 'pending'
    }
  ]);

  const handleAction = (id, type) => {
    // Set to loading
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'loading' } : t));
    
    // Simulate network request
    setTimeout(() => {
      setTasks(prevTasks => prevTasks.map(t => t.id === id ? { ...t, status: 'completed' } : t));
    }, 1500);
  };

  return (
    <div className="dashboard-grid">
      <div className="grid-col-12" style={{ marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Automated AI Agronomist</h2>
        <p style={{ color: 'var(--text-muted)' }}>Personalized tasks and region-based suggestions for optimal crop yield.</p>
      </div>

      <div className="grid-col-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel" 
          style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ margin: 0 }}>Smart Action Plan</h3>
            <span style={{ padding: '4px 12px', background: 'rgba(46, 213, 115, 0.2)', color: 'var(--success-color)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>Active</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             <AnimatePresence>
               {tasks.map((task) => (
                 <motion.div 
                   key={task.id}
                   layout
                   initial={{ opacity: 0, scale: 0.95 }}
                   animate={{ opacity: 1, scale: 1, borderColor: task.status === 'completed' ? 'rgba(46, 213, 115, 0.5)' : 'var(--glass-border)' }}
                   transition={{ duration: 0.3 }}
                   style={{ 
                     display: 'flex', gap: '1rem', padding: '1.5rem', 
                     background: task.status === 'completed' ? 'rgba(46, 213, 115, 0.05)' : 'rgba(255, 255, 255, 0.03)', 
                     borderRadius: '12px', 
                     border: '1px solid var(--glass-border)',
                     opacity: task.status === 'completed' ? 0.7 : 1
                   }}
                 >
                   <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: task.status === 'completed' ? 'rgba(46, 213, 115, 0.1)' : task.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                     {task.status === 'completed' ? <Check color="var(--success-color)" /> : task.icon}
                   </div>
                   <div style={{ flex: 1 }}>
                      <h4 style={{ marginBottom: '0.25rem', fontSize: '1.1rem', color: task.titleColor || 'var(--text-main)', textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>
                        {task.title}
                      </h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>{task.description}</p>
                      
                      {task.status === 'pending' && (
                        <button 
                          className={`btn ${task.type === 'auto' ? 'btn-primary' : 'btn-outline'}`} 
                          style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                          onClick={() => handleAction(task.id, task.type)}
                        >
                          {task.type === 'auto' ? 'Apply Change Automatically' : 'Mark as Done'}
                        </button>
                      )}

                      {task.status === 'loading' && (
                        <button 
                          className="btn" 
                          style={{ padding: '8px 16px', fontSize: '0.9rem', background: 'transparent', border: '1px solid var(--text-muted)', color: 'var(--text-muted)', cursor: 'not-allowed' }}
                          disabled
                        >
                          <Loader2 size={16} className="pulse-badge" style={{ animation: 'spin 1.5s linear infinite', marginRight: '8px' }} />
                          Processing...
                        </button>
                      )}

                      {task.status === 'completed' && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--success-color)', fontSize: '0.9rem', fontWeight: 500 }}>
                          <Check size={16} />
                          {task.type === 'auto' ? 'Applied Successfully' : 'Marked as Completed'}
                        </span>
                      )}
                   </div>
                 </motion.div>
               ))}
             </AnimatePresence>

             {tasks.every(t => t.status === 'completed') && (
               <motion.div 
                 initial={{ opacity: 0 }} 
                 animate={{ opacity: 1 }} 
                 style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}
               >
                 All tasks are completed for today. Great job!
               </motion.div>
             )}
          </div>
        </motion.div>
      </div>

      <div className="grid-col-4">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel" 
          style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
            <MapPin size={18} />
            <h4 style={{ margin: 0, fontWeight: 500 }}>Weather & Environment</h4>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
               <Sun size={36} color="var(--warning-color)" />
               <div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}>32°C</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Clear Sky, High UV</div>
               </div>
             </div>

             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
               <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', textAlign: 'center' }}>
                 <CloudRain size={24} style={{ margin: '0 auto 8px', color: 'var(--primary-color)' }} />
                 <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Precipitation</div>
                 <div style={{ fontWeight: 600 }}>0 mm</div>
               </div>
               <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', textAlign: 'center' }}>
                 <Cloud size={24} style={{ margin: '0 auto 8px', color: 'var(--text-main)' }} />
                 <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Cloud Cover</div>
                 <div style={{ fontWeight: 600 }}>15%</div>
               </div>
             </div>

             <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(0, 210, 255, 0.05)', borderRadius: '12px', border: '1px solid rgba(0, 210, 255, 0.2)' }}>
               <h4 style={{ color: 'var(--primary-color)', marginBottom: '4px', fontSize: '0.95rem' }}>AI Insight</h4>
               <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ideal conditions for foliar feeding tomorrow morning between 6:00 AM and 8:00 AM before UV peaks.</p>
             </div>
          </div>
        </motion.div>
      </div>
      
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Recommendations;
