import { useState, useEffect, useMemo } from 'react';
import UserCard from '../components/ui/UserCard';

export default function Team() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let ignore = false;
    async function loadData() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (!ignore) {
          setUsers(data);
          setLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setLoading(false);
        }
      }
    }
    loadData();
    return () => {
      ignore = true;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const q = searchQuery.toLowerCase().trim();
    return users.filter(
      user =>
        user.name?.toLowerCase().includes(q) ||
        user.email?.toLowerCase().includes(q) ||
        user.username?.toLowerCase().includes(q)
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
            მონაცემები იტვირთება დინამიურად <strong>JSONPlaceholder API</strong>-დან (
            <code className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded text-xs border border-blue-200">/users</code>):
          </p>
        </div>
        <button
          type="button"
          id="reload-users-btn"
          className="reload-team-btn"
          aria-label="მონაცემების განახლება"
          title="მონაცემების განახლება"
          onClick={fetchUsers}
        >
          <i className={`fa-solid fa-arrows-rotate${loading ? ' fa-spin' : ''}`}></i>
          <span className="hidden sm:inline">მონაცემების განახლება</span>
        </button>
      </div>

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
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}
