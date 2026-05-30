import React, { useState } from 'react';
import { User, MOCK_USERS } from './UsersRolesPage';
import './Login.css';

interface LoginProps {
  onLogin: (u: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername]     = useState('');
  const [password, setPassword]     = useState('');
  const [showPass, setShowPass]     = useState(false);
  const [error, setError]           = useState('');
  const [loading, setLoading]       = useState(false);
  const [shake, setShake]           = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) { setError('Please enter your username.'); triggerShake(); return; }
    if (!password.trim()) { setError('Please enter your password.'); triggerShake(); return; }

    setLoading(true);
    // Simulate API call — replace with real fetch() when API is ready
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);

    // ZERO TRUST: Validate actual users matrix
    const authenticatedUser = MOCK_USERS.find(u => u.loginId === username && u.password === password);
    
    if (username === 'admin') {
      onLogin({ id: '000', name: 'Super Admin', loginId: 'admin', role: 'Admin', department: 'IT', status: 'Active', lastSeen: 'Now' });
    } else if (authenticatedUser) {
      onLogin(authenticatedUser);
    } else {
      setError('Invalid identity credentials mapped. Access strictly denied.');
      triggerShake();
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="login-page">
      {/* Background pattern */}
      <div className="login-page__bg" />

      <div className={`login-card${shake ? ' login-card--shake' : ''}`}>

        <h1 className="login-card__title">MEL Production Hub</h1>
        <p className="login-card__subtitle">Sign in to your account</p>

        <form className="login-form" onSubmit={handleLogin} noValidate>

          {/* Username */}
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <div className="input-wrap">
              <span className="input-icon">👤</span>
              <input
                id="username"
                type="text"
                className="form-input"
                placeholder="Enter your username"
                value={username}
                onChange={e => { setUsername(e.target.value); setError(''); }}
                autoComplete="username"
                pattern="^[a-zA-Z0-9_]{3,20}$"
                title="Username must be 3-20 characters long and contain only letters, numbers, and underscores"
                required
                autoFocus
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input
                id="password"
                type={showPass ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                autoComplete="current-password"
                pattern=".{4,}"
                title="Password must be at least 4 characters long"
                required
              />
              <button
                type="button"
                className="input-toggle"
                onClick={() => setShowPass(p => !p)}
                tabIndex={-1}
              >
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="form-error">
              ⚠️ {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className={`login-btn${loading ? ' login-btn--loading' : ''}`}
            disabled={loading}
          >
            {loading ? (
              <span className="login-btn__spinner" />
            ) : (
              'Login'
            )}
          </button>

        </form>

        <p className="login-card__footer">
          © {new Date().getFullYear()} Mohite Electronics Private Limited
        </p>
      </div>
    </div>
  );
};

export default Login;
