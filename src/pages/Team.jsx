import { useState, useEffect } from 'react';
import UserCard from '../components/ui/UserCard';

export default function Team() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      setUsers(data.slice(0, 8));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <section id="team" className="card card-blue bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-6">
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

      {!loading && !error && (
        <div id="users-container" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {users.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}
