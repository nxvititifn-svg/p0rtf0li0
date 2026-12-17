import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { saveAuth, clearAuth, getStoredUser, getToken, validateLevelAge } from '../services/api';

const INITIAL_REGISTER = {
  name: '',
  email: '',
  password: '',
  role: '',
  level: 'junior',
  age: '',
  skills: '',
};

const INITIAL_LOGIN = {
  email: '',
  password: '',
};

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [loginData, setLoginData] = useState(INITIAL_LOGIN);
  const [registerData, setRegisterData] = useState(INITIAL_REGISTER);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [currentUser, setCurrentUser] = useState(() => (getToken() ? getStoredUser() : null));

  useEffect(() => {
    const syncUser = () => {
      setCurrentUser(getToken() ? getStoredUser() : null);
    };
    window.addEventListener('auth-change', syncUser);
    window.addEventListener('storage', syncUser);
    return () => {
      window.removeEventListener('auth-change', syncUser);
      window.removeEventListener('storage', syncUser);
    };
  }, []);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError(null);
    setSuccess(null);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await api.post('/api/auth/login', {
        email: loginData.email.trim(),
        password: loginData.password,
      });

      const { token, user, message } = response.data;
      saveAuth(token, user);
      setCurrentUser(user);
      setSuccess(message || 'ავტორიზაცია წარმატებულია');
      setLoginData(INITIAL_LOGIN);
      setTimeout(() => navigate('/home'), 600);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'ავტორიზაცია ვერ მოხერხდა');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const ageError = validateLevelAge(registerData.level, registerData.age);
    if (ageError) {
      setError(ageError);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        name: registerData.name.trim(),
        email: registerData.email.trim(),
        password: registerData.password,
        level: registerData.level,
        ...(registerData.role.trim() && { role: registerData.role.trim() }),
        ...(registerData.age !== '' && { age: Number(registerData.age) }),
        ...(registerData.skills.trim() && {
          skills: registerData.skills
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      };

      const response = await api.post('/api/auth/register', payload);
      const { token, user, message } = response.data;
      saveAuth(token, user);
      setCurrentUser(user);
      setSuccess(message || 'რეგისტრაცია წარმატებულია');
      setRegisterData(INITIAL_REGISTER);
      setTimeout(() => navigate('/home'), 600);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'რეგისტრაცია ვერ მოხერხდა');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearAuth();
    setCurrentUser(null);
    setError(null);
    setSuccess('თქვენ გახვედით სისტემიდან');
  };

  return (
    <section id="auth" className="card card-blue auth-section">
      <div className="auth-container">
        <h2 className="section-title section-title-blue">
          {mode === 'login' ? 'სისტემაში შესვლა' : 'რეგისტრაცია'}
        </h2>

        {currentUser && (
          <div className="auth-user-box">
            <div>
              <p className="auth-user-title">
                ავტორიზებული ხართ როგორც: <strong>{currentUser.name}</strong>{' '}
                <span className="team-skill-badge">
                  {currentUser.rank === 'admin'
                    ? 'ადმინი'
                    : currentUser.rank === 'viewer'
                      ? 'დამთვალიერებელი (Viewer)'
                      : 'მომხმარებელი'}
                </span>
              </p>
              <p className="auth-user-sub">{currentUser.email}</p>
            </div>
            <div className="auth-user-actions">
              <button
                type="button"
                className="team-btn-primary"
                onClick={() => navigate('/team')}
              >
                თანამშრომლები
              </button>
              <button
                type="button"
                className="team-btn-secondary"
                onClick={handleLogout}
              >
                გასვლა
              </button>
            </div>
          </div>
        )}

        <div className="auth-tabs" role="tablist" aria-label="ავტორიზაციის რეჟიმი">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={`auth-tab${mode === 'login' ? ' auth-tab-active' : ''}`}
            onClick={() => switchMode('login')}
          >
            შესვლა
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            className={`auth-tab${mode === 'register' ? ' auth-tab-active' : ''}`}
            onClick={() => switchMode('register')}
          >
            რეგისტრაცია
          </button>
        </div>

        {error && <div className="auth-alert auth-alert-error">{error}</div>}
        {success && <div className="auth-alert auth-alert-success">{success}</div>}

        {mode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <label className="auth-field">
              <span>იმეილი *</span>
              <input
                type="email"
                required
                value={loginData.email}
                onChange={(e) => setLoginData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="name@example.com"
                className="team-form-input"
              />
            </label>

            <label className="auth-field">
              <span>პაროლი *</span>
              <input
                type="password"
                required
                value={loginData.password}
                onChange={(e) => setLoginData((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="••••••••"
                className="team-form-input"
              />
            </label>

            <button type="submit" disabled={loading} className="team-btn-primary auth-submit-btn">
              {loading ? 'იგზავნება...' : 'შესვლა'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="auth-form">
            <label className="auth-field">
              <span>სახელი *</span>
              <input
                type="text"
                required
                value={registerData.name}
                onChange={(e) => setRegisterData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="სახელი გვარი"
                className="team-form-input"
              />
            </label>

            <label className="auth-field">
              <span>იმეილი *</span>
              <input
                type="email"
                required
                value={registerData.email}
                onChange={(e) => setRegisterData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="name@example.com"
                className="team-form-input"
              />
            </label>

            <label className="auth-field">
              <span>პაროლი *</span>
              <input
                type="password"
                required
                minLength={6}
                value={registerData.password}
                onChange={(e) => setRegisterData((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="მინიმუმ 6 სიმბოლო"
                className="team-form-input"
              />
            </label>

            <div className="team-add-form-grid">
              <label className="auth-field">
                <span>დონე</span>
                <select
                  value={registerData.level}
                  onChange={(e) => setRegisterData((prev) => ({ ...prev, level: e.target.value }))}
                  className="team-form-input"
                >
                  <option value="junior">Junior (12-18)</option>
                  <option value="senior">Senior (18+)</option>
                </select>
              </label>

              <label className="auth-field">
                <span>ასაკი</span>
                <input
                  type="number"
                  min={registerData.level === 'junior' ? 12 : 18}
                  max={registerData.level === 'junior' ? 18 : undefined}
                  value={registerData.age}
                  onChange={(e) => setRegisterData((prev) => ({ ...prev, age: e.target.value }))}
                  placeholder={registerData.level === 'junior' ? '12 - 18' : '18+'}
                  className="team-form-input"
                />
              </label>
            </div>

            <label className="auth-field">
              <span>როლი</span>
              <input
                type="text"
                value={registerData.role}
                onChange={(e) => setRegisterData((prev) => ({ ...prev, role: e.target.value }))}
                placeholder="მაგ: Frontend Developer"
                className="team-form-input"
              />
            </label>

            <label className="auth-field">
              <span>უნარები (მძიმით გამოყოფილი)</span>
              <input
                type="text"
                value={registerData.skills}
                onChange={(e) => setRegisterData((prev) => ({ ...prev, skills: e.target.value }))}
                placeholder="React, Node.js, MongoDB"
                className="team-form-input"
              />
            </label>

            <button type="submit" disabled={loading} className="team-btn-primary auth-submit-btn">
              {loading ? 'იგზავნება...' : 'რეგისტრაცია'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
