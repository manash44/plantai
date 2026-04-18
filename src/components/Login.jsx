import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Mail, Lock, User, ArrowRight } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (isLogin) {
      // Simple hardcoded credentials for demonstration
      if (email === 'admin@plantai.com' && password === 'admin123') {
        onLogin();
      } else {
        setError('Invalid credentials. Try admin@plantai.com / admin123');
      }
    } else {
      // Formally sign up
      onLogin();
    }
  };

  return (
    <div className="auth-container">
      <motion.div 
        className="glass-panel auth-box"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="auth-header">
          <Leaf size={48} className="brand-icon" />
          <h2 className="text-gradient">PlantAI</h2>
          <p>{isLogin ? 'Welcome back! Please login to your account.' : 'Create an account to get started.'}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div
                key="name-field"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="input-group"
              >
                <User size={20} className="input-icon" />
                <input type="text" placeholder="Full Name" required={!isLogin} />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="input-group">
            <Mail size={20} className="input-icon" />
            <input 
              type="email" 
              placeholder="Email Address" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <Lock size={20} className="input-icon" />
            <input 
              type="password" 
              placeholder="Password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div style={{ color: 'var(--danger-color)', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}

          {isLogin && <a href="#" className="forgot-password">Forgot Password?</a>}

          <button type="submit" className="btn btn-primary auth-btn">
            {isLogin ? 'Sign In' : 'Sign Up'}
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button className="text-link" onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}>
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
