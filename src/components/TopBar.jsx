import { Bell, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const TopBar = () => {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="top-bar"
    >
      <div>
        <h1>Welcome back, Alex! 👋</h1>
        <p style={{ color: 'var(--text-muted)' }}>Here's what's happening with your crops today.</p>
      </div>

      <div className="user-profile">
        <div className="glass-panel" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '20px' }}>
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-main)',
              outline: 'none',
              fontFamily: 'inherit'
            }} 
          />
        </div>
        
        <button className="btn btn-outline" style={{ padding: '10px', borderRadius: '50%' }}>
          <Bell size={20} />
        </button>

        <div className="avatar">
          A
        </div>
      </div>
    </motion.header>
  );
};

export default TopBar;
