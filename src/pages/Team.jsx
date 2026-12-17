import { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import UserCard from '../components/ui/UserCard';

const API_URL = 'http://localhost:3000/api/users';
const CREATE_USER_URL = 'http://localhost:3000/users';

const INITIAL_FORM = {
  name: '',
  email: '',
  role: '',
  age: '',
  skills: '',
};

export default function Team() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    if (!selectedUser) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedUser(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedUser]);

  const requestUsers = useCallback(async (signal) => {
    const response = await axios.get(API_URL, { signal });
    return response.data?.data || [];
  }, []);

  const handleReload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestUsers();
      setUsers(data);
    } catch (err) {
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
      } catch (err) {
        if (axios.isCancel(err) || err.name === 'CanceledError') return;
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
    setSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        ...(formData.role.trim() && { role: formData.role.trim() }),
        ...(formData.age !== '' && { age: Number(formData.age) }),
        ...(formData.skills.trim() && {
          skills: formData.skills
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      };

      const response = await axios.post(CREATE_USER_URL, payload);
      const createdUser = response.data?.data;
      if (createdUser) {
        setUsers((prev) => [...prev, createdUser]);
      }
      setFormData(INITIAL_FORM);
      setShowForm(false);
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || err.message || 'მომხმარებლის დამატება ვერ მოხერხდა'
      );
    } finally {
      setSubmitting(false);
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

      {showForm && (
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
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              placeholder="როლი (მაგ: Frontend Developer)"
              className="team-form-input"
            />
            <input
              type="number"
              name="age"
              min="0"
              value={formData.age}
              onChange={handleInputChange}
              placeholder="ასაკი"
              className="team-form-input"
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
        <div id="users-error" className="text-center py-6 text-red-600 bg-red-50 dark:bg-red-950/30 rounded-xl border border-red-200 dark:border-red-800">
          <p>დაფიქსირდა შეცდომა მონაცემების წამოღებისას. გთხოვთ, სცადოთ მოგვიანებით.</p>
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
              onSelect={setSelectedUser}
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

            <div className="team-modal-body">
              <div className="team-modal-row">
                <span className="team-modal-label">იმეილი:</span>
                <a
                  href={`mailto:${selectedUser.email}`}
                  className="team-modal-email"
                >
                  {selectedUser.email}
                </a>
              </div>

              <div className="team-modal-row">
                <span className="team-modal-label">ასაკი:</span>
                <span className="team-modal-value">
                  {selectedUser.age ?? 'მითითებული არ არის'}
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
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
