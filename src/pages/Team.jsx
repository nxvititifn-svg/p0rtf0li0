import { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import api, { getStoredUser, validateLevelAge } from '../services/api';
import UserCard from '../components/ui/UserCard';

const API_URL = '/api/users';
const CREATE_USER_URL = '/users';

const INITIAL_FORM = {
  name: '',
  email: '',
  role: '',
  level: 'junior',
  age: '',
  skills: '',
};

export default function Team() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [authRequired, setAuthRequired] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(false);
  const [editForm, setEditForm] = useState(INITIAL_FORM);
  const [editError, setEditError] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const currentUser = getStoredUser();
  const isAdmin = currentUser?.rank === 'admin';
  const canSeeAll = isAdmin || currentUser?.rank === 'viewer';

  useEffect(() => {
    if (!selectedUser) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedUser(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedUser]);

  const requestUsers = useCallback(async (signal) => {
    const response = await api.get(API_URL, { signal });
    return response.data?.data || [];
  }, []);

  const handleReload = useCallback(async () => {
    setLoading(true);
    setError(null);
    setAuthRequired(false);
    try {
      const data = await requestUsers();
      setUsers(data);
    } catch (err) {
      if (err.response?.status === 401) {
        setAuthRequired(true);
      }
      setError(err.response?.data?.message || err.message || 'მონაცემების წამოღება ვერ მოხერხდა');
    } finally {
      setLoading(false);
    }
  }, [requestUsers]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialUsers() {
      try {
        const data = await requestUsers(controller.signal);
        setUsers(data);
        setAuthRequired(false);
      } catch (err) {
        if (axios.isCancel(err) || err.name === 'CanceledError') return;
        if (err.response?.status === 401) {
          setAuthRequired(true);
        }
        setError(err.response?.data?.message || err.message || 'მონაცემების წამოღება ვერ მოხერხდა');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadInitialUsers();
    return () => controller.abort();
  }, [requestUsers]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    const ageError = validateLevelAge(formData.level, formData.age);
    if (ageError) {
      setSubmitError(ageError);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        level: formData.level,
        ...(formData.role.trim() && { role: formData.role.trim() }),
        ...(formData.age !== '' && { age: Number(formData.age) }),
        ...(formData.skills.trim() && {
          skills: formData.skills
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      };

      const response = await api.post(CREATE_USER_URL, payload);
      const createdUser = response.data?.data;
      if (createdUser) {
        setUsers((prev) => [...prev, createdUser]);
      }
      setFormData(INITIAL_FORM);
      setShowForm(false);
    } catch (err) {
      if (err.response?.status === 401) {
        setAuthRequired(true);
        navigate('/auth');
        return;
      }
      setSubmitError(
        err.response?.data?.message || err.message || 'მომხმარებლის დამატება ვერ მოხერხდა'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openUserModal = (user) => {
    setSelectedUser(user);
    setEditingUser(false);
    setEditError(null);
    setEditForm({
      name: user.name || '',
      email: user.email || '',
      role: user.role || '',
      level: user.level || 'junior',
      rank: user.rank || 'user',
      age: user.age ?? '',
      skills: Array.isArray(user.skills) ? user.skills.join(', ') : '',
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!selectedUser) return;
    const ageError = validateLevelAge(editForm.level, editForm.age);
    if (ageError) {
      setEditError(ageError);
      return;
    }

    setSavingEdit(true);
    setEditError(null);

    try {
      const payload = {
        name: editForm.name.trim(),
        email: editForm.email.trim(),
        role: editForm.role.trim() || 'დეველოპერი',
        level: editForm.level || 'junior',
        rank: editForm.rank || 'user',
        age: editForm.age !== '' ? Number(editForm.age) : undefined,
        skills: editForm.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };

      const response = await api.put(`/users/${selectedUser._id}`, payload);
      const updated = response.data?.data;
      if (updated) {
        setUsers((prev) => prev.map((u) => (u._id === updated._id ? updated : u)));
        setSelectedUser(updated);
      }
      setEditingUser(false);
    } catch (err) {
      setEditError(err.response?.data?.message || err.message || 'განახლება ვერ მოხერხდა');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await api.delete(`/users/${userId}`);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      setSelectedUser(null);
    } catch (err) {
      setEditError(err.response?.data?.message || err.message || 'წაშლა ვერ მოხერხდა');
    }
  };

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const q = searchQuery.toLowerCase().trim();
    return users.filter(
      user =>
        user.name?.toLowerCase().includes(q) ||
        user.email?.toLowerCase().includes(q) ||
        user.role?.toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  return (
    <section id="team" className="card card-blue bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="min-w-0">
          <h2 className="section-title section-title-blue text-2xl font-bold text-slate-900 pb-2 relative">
            თანამშრომლები &amp; გუნდი
          </h2>
          <p className="section-desc mt-1 text-slate-600 dark:text-slate-400 text-sm hidden sm:block">
            მონაცემები იტვირთება დინამიურად <strong>Backend API</strong>-დან (
            <code className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded text-xs border border-blue-200">/api/users</code>):
          </p>
        </div>
        <div className="team-header-actions">
          {isAdmin && (
            <button
              type="button"
              id="toggle-add-user-btn"
              className="reload-team-btn"
              aria-label="ახალი წევრის დამატება"
              title="ახალი წევრის დამატება"
              aria-expanded={showForm}
              onClick={() => {
                setShowForm((prev) => !prev);
                setSubmitError(null);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="currentColor"
                width="18"
                height="18"
                aria-hidden="true"
              >
                <path d="M160 144C151.2 144 144 151.2 144 160L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 160C496 151.2 488.8 144 480 144L160 144zM96 160C96 124.7 124.7 96 160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160zM296 408L296 344L232 344C218.7 344 208 333.3 208 320C208 306.7 218.7 296 232 296L296 296L296 232C296 218.7 306.7 208 320 208C333.3 208 344 218.7 344 232L344 296L408 296C421.3 296 432 306.7 432 320C432 333.3 421.3 344 408 344L344 344L344 408C344 421.3 333.3 432 320 432C306.7 432 296 421.3 296 408z" />
              </svg>
              <span className="hidden sm:inline">დამატება</span>
            </button>
          )}

          <button
            type="button"
            id="reload-users-btn"
            className="reload-team-btn"
            aria-label="მონაცემების განახლება"
            title="მონაცემების განახლება"
            onClick={handleReload}
          >
            <i className={`fa-solid fa-arrows-rotate${loading ? ' fa-spin' : ''}`}></i>
            <span className="hidden sm:inline">მონაცემების განახლება</span>
          </button>
        </div>
      </div>

      {isAdmin && showForm && (
        <form onSubmit={handleCreateUser} className="team-add-form">
          <div className="team-add-form-header">
            <h3 className="team-add-form-title">ახალი თანამშრომლის დამატება</h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="team-modal-close"
              style={{ position: 'static' }}
              aria-label="დახურვა"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div className="team-add-form-grid">
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              placeholder="სახელი *"
              className="team-form-input"
            />
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              placeholder="იმეილი *"
              className="team-form-input"
            />
            <select
              name="level"
              value={formData.level}
              onChange={handleInputChange}
              className="team-form-input"
              aria-label="დონე"
            >
              <option value="junior">Junior (12-18)</option>
              <option value="senior">Senior (18+)</option>
            </select>
            <input
              type="number"
              name="age"
              min={formData.level === 'junior' ? 12 : 18}
              max={formData.level === 'junior' ? 18 : undefined}
              value={formData.age}
              onChange={handleInputChange}
              placeholder={formData.level === 'junior' ? 'ასაკი (12-18)' : 'ასაკი (18+)'}
              className="team-form-input"
            />
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              placeholder="როლი (მაგ: Frontend Developer)"
              className="team-form-input team-add-form-full"
            />
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              placeholder="უნარები მძიმით (მაგ: React, Node.js)"
              className="team-form-input team-add-form-full"
            />
          </div>

          {submitError && <p className="team-form-error">{submitError}</p>}

          <div className="team-add-form-actions">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="team-btn-secondary"
            >
              გაუქმება
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="team-btn-primary"
            >
              {submitting ? 'იგზავნება...' : 'შენახვა'}
            </button>
          </div>
        </form>
      )}

      {/* ძებნის ველი გუნდის წევრებისთვის */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <i className="fa-solid fa-magnifying-glass"></i>
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="მოძებნეთ თანამშრომელი სახელით ან იმეილით..."
            className="search-input-box"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
              title="გასუფთავება"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          )}
        </div>

        {!loading && !error && (
          <div className="search-stats-text">
            ნაჩვენებია: <strong>{filteredUsers.length}</strong> წევრი (სულ {users.length})
          </div>
        )}
      </div>

      {loading && (
        <div id="users-loading" className="text-center py-12 text-slate-500 flex flex-col items-center gap-3">
          <i className="fa-solid fa-circle-notch fa-spin text-3xl text-blue-600"></i>
          <span className="text-base font-medium">იტვირთება თანამშრომლების მონაცემები...</span>
        </div>
      )}

      {error && !loading && (
        <div id="users-error" className="team-auth-prompt">
          <p>{error}</p>
          {authRequired && (
            <Link to="/auth" className="team-btn-primary" style={{ display: 'inline-block', marginTop: '0.75rem', textDecoration: 'none' }}>
              შესვლა / რეგისტრაცია
            </Link>
          )}
        </div>
      )}

      {!loading && !error && filteredUsers.length === 0 && (
        <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-300">
          <p className="text-slate-700 font-medium">თანამშრომელი ვერ მოიძებნა</p>
        </div>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <div id="users-container" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredUsers.map(user => (
            <UserCard
              key={user._id || user.id}
              user={user}
              onSelect={openUserModal}
            />
          ))}
        </div>
      )}

      {selectedUser && (
        <div
          className="team-modal-backdrop"
          onClick={() => setSelectedUser(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
        >
          <div
            className="team-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedUser(null)}
              className="team-modal-close"
              aria-label="დახურვა"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="team-modal-header">
              <div className="member-pfp" aria-hidden="true">
                {selectedUser.name ? selectedUser.name.charAt(0).toUpperCase() : '?'}
              </div>
              <div style={{ minWidth: 0 }}>
                <h3 id="member-modal-title" className="team-modal-title">
                  {selectedUser.name}
                </h3>
                <p className="team-modal-role">
                  {selectedUser.role || 'დეველოპერი'}
                </p>
              </div>
            </div>

            {editingUser && isAdmin ? (
              <form onSubmit={handleSaveEdit} className="auth-form">
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="სახელი *"
                  className="team-form-input"
                />
                <input
                  type="email"
                  required
                  value={editForm.email}
                  onChange={(e) => setEditForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="იმეილი *"
                  className="team-form-input"
                />
                <input
                  type="text"
                  value={editForm.role}
                  onChange={(e) => setEditForm((p) => ({ ...p, role: e.target.value }))}
                  placeholder="როლი"
                  className="team-form-input"
                />
                <select
                  value={editForm.rank || 'user'}
                  onChange={(e) => setEditForm((p) => ({ ...p, rank: e.target.value }))}
                  className="team-form-input"
                  aria-label="რანგი"
                >
                  <option value="user">მომხმარებელი (User)</option>
                  <option value="viewer">დამთვალიერებელი (Viewer)</option>
                  <option value="admin">ადმინი (Admin)</option>
                </select>
                <select
                  value={editForm.level || 'junior'}
                  onChange={(e) => setEditForm((p) => ({ ...p, level: e.target.value }))}
                  className="team-form-input"
                  aria-label="დონე"
                >
                  <option value="junior">Junior (12-18)</option>
                  <option value="senior">Senior (18+)</option>
                </select>
                <input
                  type="number"
                  min={editForm.level === 'junior' ? 12 : 18}
                  max={editForm.level === 'junior' ? 18 : undefined}
                  value={editForm.age}
                  onChange={(e) => setEditForm((p) => ({ ...p, age: e.target.value }))}
                  placeholder={editForm.level === 'junior' ? 'ასაკი (12-18)' : 'ასაკი (18+)'}
                  className="team-form-input"
                />
                <input
                  type="text"
                  value={editForm.skills}
                  onChange={(e) => setEditForm((p) => ({ ...p, skills: e.target.value }))}
                  placeholder="უნარები მძიმით"
                  className="team-form-input"
                />
                {editError && <p className="team-form-error">{editError}</p>}
                <div className="team-add-form-actions">
                  <button
                    type="button"
                    className="team-btn-secondary"
                    onClick={() => setEditingUser(false)}
                  >
                    გაუქმება
                  </button>
                  <button type="submit" disabled={savingEdit} className="team-btn-primary">
                    {savingEdit ? 'ინახება...' : 'შენახვა'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="team-modal-body">
                <div className="team-modal-row">
                  <span className="team-modal-label">რანგი:</span>
                  <span className="team-skill-badge">
                    {selectedUser.rank === 'admin'
                      ? 'ადმინი'
                      : selectedUser.rank === 'viewer'
                        ? 'დამთვალიერებელი (Viewer)'
                        : 'მომხმარებელი'}
                  </span>
                </div>

                {selectedUser.level && (
                  <div className="team-modal-row">
                    <span className="team-modal-label">დონე:</span>
                    <span className="team-skill-badge">
                      {selectedUser.level === 'senior' ? 'Senior' : 'Junior'}
                    </span>
                  </div>
                )}

                <div className="team-modal-row">
                  <span className="team-modal-label">იმეილი:</span>
                  {selectedUser.email ? (
                    <a
                      href={`mailto:${selectedUser.email}`}
                      className="team-modal-email"
                    >
                      {selectedUser.email}
                    </a>
                  ) : (
                    <span className="team-modal-empty">დაფარულია (მხოლოდ ადმინისთვის)</span>
                  )}
                </div>

                <div className="team-modal-row">
                  <span className="team-modal-label">ასაკი:</span>
                  <span className="team-modal-value">
                    {selectedUser.isPrivate && !canSeeAll
                      ? 'დაფარულია (მხოლოდ ადმინისთვის)'
                      : selectedUser.age ?? 'მითითებული არ არის'}
                  </span>
                </div>

                <div className="team-modal-skills-block">
                  <span className="team-modal-label">უნარები:</span>
                  {selectedUser.skills?.length > 0 ? (
                    <div className="team-modal-skills">
                      {selectedUser.skills.map((skill, idx) => (
                        <span key={`${skill}-${idx}`} className="team-skill-badge">
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="team-modal-empty">უნარები დამატებული არ არის</span>
                  )}
                </div>

                {selectedUser.createdAt && (
                  <div className="team-modal-footer">
                    <span>დამატების თარიღი:</span>
                    <span>{new Date(selectedUser.createdAt).toLocaleDateString('ka-GE')}</span>
                  </div>
                )}

                {editError && <p className="team-form-error">{editError}</p>}

                {isAdmin && (
                  <div className="team-add-form-actions">
                    <button
                      type="button"
                      className="team-btn-secondary"
                      onClick={() => handleDeleteUser(selectedUser._id)}
                    >
                      წაშლა
                    </button>
                    <button
                      type="button"
                      className="team-btn-primary"
                      onClick={() => setEditingUser(true)}
                    >
                      რედაქტირება
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
