import { useState, useEffect, useMemo } from 'react';
import CommentCard from '../components/ui/CommentCard';
import { toGeorgianComment } from '../data/georgianComments';

export default function Comments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  async function fetchComments() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/comments');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const georgianData = data.slice(0, 60).map(toGeorgianComment);
      setComments(georgianData);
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
        const res = await fetch('https://jsonplaceholder.typicode.com/comments');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (!ignore) {
          const georgianData = data.slice(0, 60).map(toGeorgianComment);
          setComments(georgianData);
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

  // ძებნა ქართული სახელით, იმეილით ან კომენტარის ტექსტით
  const filteredComments = useMemo(() => {
    if (!searchQuery.trim()) return comments;
    const q = searchQuery.toLowerCase().trim();
    return comments.filter(
      comment =>
        comment.name?.toLowerCase().includes(q) ||
        comment.email?.toLowerCase().includes(q) ||
        comment.body?.toLowerCase().includes(q)
    );
  }, [comments, searchQuery]);

  return (
    <section id="comments-section" className="card card-purple bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="min-w-0">
          <h2 className="section-title section-title-purple text-2xl font-bold text-slate-900 pb-2 relative">
            კომენტარები &amp; გამოხმაურებები
          </h2>
          <p className="section-desc mt-1 text-sm">
            მონაცემები იტვირთება <strong>JSONPlaceholder API</strong>-დან (
            <code className="comment-badge font-mono text-xs">
              /comments
            </code>
            ) და წარმოდგენილია ქართულ ენაზე.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchComments}
          className="reload-action-btn self-start sm:self-auto"
          title="მონაცემების განახლება"
        >
          <i className={`fa-solid fa-arrows-rotate${loading ? ' fa-spin' : ''}`}></i>
          <span>განახლება</span>
        </button>
      </div>

      {/* ძებნის ველი (Search Bar) */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <i className="fa-solid fa-magnifying-glass"></i>
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="მოძებნეთ სახელით, იმეილით ან ტექსტით..."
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

        {/* შედეგების სტატისტიკა */}
        {!loading && !error && (
          <div className="search-stats-text">
            <span>
              ნაპოვნია: <strong>{filteredComments.length}</strong> კომენტარი (სულ {comments.length})
            </span>
            {searchQuery && (
              <span className="search-tag-badge">
                საძიებო სიტყვა: &ldquo;{searchQuery}&rdquo;
              </span>
            )}
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-16 text-slate-500 flex flex-col items-center gap-3">
          <i className="fa-solid fa-circle-notch fa-spin text-3xl text-purple-600"></i>
          <span className="text-base font-medium">იტვირთება კომენტარები...</span>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="text-center py-6 text-red-600 bg-red-50 rounded-xl border border-red-200">
          <p>დაფიქსირდა შეცდომა კომენტარების წამოღებისას: {error}</p>
          <button
            onClick={fetchComments}
            className="mt-3 px-4 py-1.5 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors cursor-pointer"
          >
            ხელახლა ცდა
          </button>
        </div>
      )}

      {/* No Results */}
      {!loading && !error && filteredComments.length === 0 && (
        <div className="text-center py-12 rounded-xl border border-dashed border-slate-300">
          <i className="fa-solid fa-comments text-3xl text-slate-400 mb-2"></i>
          <p className="font-medium">კომენტარი ვერ მოიძებნა</p>
          <p className="text-xs text-slate-500 mt-1">
            სცადეთ სხვა ქართული საძიებო სიტყვა ან გაასუფთავეთ საძიებო ველი.
          </p>
        </div>
      )}

      {/* Comments Grid */}
      {!loading && !error && filteredComments.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredComments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>
      )}
    </section>
  );
}
