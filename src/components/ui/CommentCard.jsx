export default function CommentCard({ comment }) {
  const initial = comment.name ? comment.name.charAt(0).toUpperCase() : '?';

  return (
    <article className="comment-card">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="comment-avatar">
              {initial}
            </div>
            <div className="min-w-0">
              <h3 className="comment-name" title={comment.name}>
                {comment.name}
              </h3>
              <a
                href={`mailto:${comment.email}`}
                className="comment-email"
                title={comment.email}
              >
                <i className="fa-solid fa-envelope"></i>
                <span className="truncate">{comment.email}</span>
              </a>
            </div>
          </div>
          <span className="comment-badge">
            #{comment.id}
          </span>
        </div>

        <p className="comment-quote">
          &ldquo;{comment.body}&rdquo;
        </p>
      </div>

      <div className="comment-footer">
        <span className="flex items-center gap-1.5">
          <i className="fa-solid fa-newspaper text-slate-400"></i> პოსტი #{comment.postId}
        </span>
        <span className="comment-footer-tag">
          გამოხმაურება
        </span>
      </div>
    </article>
  );
}
