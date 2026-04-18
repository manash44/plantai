import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, User, Bell, Globe, Moon, Sun, Shield, Loader2, CheckCircle } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // States
  const [profile, setProfile] = useState({
    name: 'Alex Agronomist',
    email: 'admin@plantai.com',
    location: 'California, USA',
    size: '500'
  });

  const [notifications, setNotifications] = useState({
    disease: true,
    nutrient: true,
    weekly: false
  });

  const [appearance, setAppearance] = useState('dark');
  const [language, setLanguage] = useState('en');

  const [security, setSecurity] = useState({
    current: '',
    newPass: '',
    confirm: ''
  });

  const handleSave = () => {
    setIsSaving(true);
    setShowSuccess(false);
    
    // Simulate API Call
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      
      if (security.newPass) {
        setSecurity({ current: '', newPass: '', confirm: '' }); // clear passwords after save
      }

      // Apply theme to body
      if (appearance === 'light') {
        document.body.classList.add('light-mode');
        localStorage.setItem('plantai_theme', 'light');
      } else {
        document.body.classList.remove('light-mode');
        localStorage.setItem('plantai_theme', 'dark');
      }

      // Hide success message after a few seconds
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1200);
  };

  return (
    <motion.div 
      className="settings-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="settings-layout">
        <div className="glass-panel settings-sidebar">
          <nav className="settings-nav">
            <button className={`settings-tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
              <User size={20} /> Profile Information
            </button>
            <button className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
              <Bell size={20} /> Notifications
            </button>
            <button className={`settings-tab ${activeTab === 'appearance' ? 'active' : ''}`} onClick={() => setActiveTab('appearance')}>
              <Moon size={20} /> Appearance
            </button>
            <button className={`settings-tab ${activeTab === 'language' ? 'active' : ''}`} onClick={() => setActiveTab('language')}>
              <Globe size={20} /> Language & Region
            </button>
            <button className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
              <Shield size={20} /> Security
            </button>
          </nav>
        </div>

        <div className="glass-panel settings-content">
          <div className="settings-header">
            <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Settings</h2>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <AnimatePresence>
                {showSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    style={{ color: 'var(--success-color)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 500 }}
                  >
                    <CheckCircle size={18} />
                    Saved Successfully
                  </motion.div>
                )}
              </AnimatePresence>
              
              <button 
                className="btn btn-primary" 
                onClick={handleSave}
                disabled={isSaving}
                style={{ minWidth: '160px', justifyContent: 'center' }}
              >
                {isSaving ? (
                  <>
                    <Loader2 size={18} style={{ animation: 'spin 1.5s linear infinite' }} /> Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} /> Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
          
          <div className="settings-form">
            {activeTab === 'profile' && (
              <div className="form-grid">
                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" value={profile.email} onChange={(e) => setProfile({...profile, email: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Farm Location</label>
                  <input type="text" value={profile.location} onChange={(e) => setProfile({...profile, location: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Farm Size (Acres)</label>
                  <input type="number" value={profile.size} onChange={(e) => setProfile({...profile, size: e.target.value})} />
                </div>
              </div>
            )}
            
            {activeTab === 'notifications' && (
              <div className="toggle-list">
                <div className="toggle-item">
                  <div>
                    <h4>Disease Alerts</h4>
                    <p>Get notified when a new disease is detected</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={notifications.disease} onChange={(e) => setNotifications({...notifications, disease: e.target.checked})} />
                    <span className="slider round"></span>
                  </label>
                </div>
                <div className="toggle-item">
                  <div>
                    <h4>Nutrient Deficiency Warnings</h4>
                    <p>Alerts about low nutrient levels</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={notifications.nutrient} onChange={(e) => setNotifications({...notifications, nutrient: e.target.checked})} />
                    <span className="slider round"></span>
                  </label>
                </div>
                <div className="toggle-item">
                  <div>
                    <h4>Weekly Reports</h4>
                    <p>Receive weekly summary of farm health</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={notifications.weekly} onChange={(e) => setNotifications({...notifications, weekly: e.target.checked})} />
                    <span className="slider round"></span>
                  </label>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="theme-selector">
                <div className={`theme-option ${appearance === 'dark' ? 'active' : ''}`} onClick={() => setAppearance('dark')}>
                  <Moon size={24} />
                  <span>Dark Mode</span>
                </div>
                <div className={`theme-option ${appearance === 'light' ? 'active' : ''}`} onClick={() => setAppearance('light')}>
                  <Sun size={24} />
                  <span>Light Mode</span>
                </div>
              </div>
            )}

            {activeTab === 'language' && (
              <div className="form-grid">
                <div className="input-group">
                  <label>Application Language</label>
                  <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                    <option value="en">English (US)</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="hi">हिंदी (Hindi)</option>
                  </select>
                </div>
              </div>
            )}
            
            {activeTab === 'security' && (
               <div className="form-grid">
                <div className="input-group">
                  <label>Current Password</label>
                  <input type="password" value={security.current} onChange={(e) => setSecurity({...security, current: e.target.value})} placeholder="Enter current password" />
                </div>
                <div className="input-group">
                  <label>New Password</label>
                  <input type="password" value={security.newPass} onChange={(e) => setSecurity({...security, newPass: e.target.value})} placeholder="Enter new password" />
                </div>
                <div className="input-group">
                  <label>Confirm New Password</label>
                  <input type="password" value={security.confirm} onChange={(e) => setSecurity({...security, confirm: e.target.value})} placeholder="Confirm new password" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </motion.div>
  );
};

export default Settings;
