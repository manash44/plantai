import { NavLink } from 'react-router-dom';
import { Leaf, LayoutDashboard, Camera, Sprout, Activity, Settings, HelpCircle, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ onLogout }) => {
  return (
    <motion.aside 
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="sidebar"
    >
      <div className="brand">
        <Leaf size={32} className="brand-icon" />
        <h2>PlantAI</h2>
      </div>

      <nav className="nav-links">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} end>
          <LayoutDashboard size={20} />
          <span className="nav-text">Dashboard</span>
        </NavLink>
        
        <NavLink to="/diagnosis" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Camera size={20} />
          <span className="nav-text">Diagnosis</span>
        </NavLink>
        
        <NavLink to="/monitoring" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Activity size={20} />
          <span className="nav-text">Monitoring</span>
        </NavLink>
        
        <NavLink to="/recommendations" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Sprout size={20} />
          <span className="nav-text">Recommendations</span>
        </NavLink>
      </nav>

      <div className="nav-links mt-auto" style={{ marginTop: 'auto' }}>
        <NavLink to="/settings" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Settings size={20} />
          <span className="nav-text">Settings</span>
        </NavLink>
        <NavLink to="/help" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <HelpCircle size={20} />
          <span className="nav-text">Help Center</span>
        </NavLink>
        <button onClick={onLogout} className="nav-item text-danger" style={{ color: 'var(--danger-color)', width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', fontSize: '1rem', padding: '12px 16px' }}>
          <LogOut size={20} />
          <span className="nav-text">Logout</span>
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
