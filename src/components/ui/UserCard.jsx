export default function UserCard({ user, onSelect }) {
  const initial = user.name ? user.name.charAt(0).toUpperCase() : '?';

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(user);
    }
  };

  return (
    <div
      className="member-card cursor-pointer"
      role="button"
      tabIndex={0}
      onClick={() => onSelect?.(user)}
      onKeyDown={handleKeyDown}
    >
      <div className="member-pfp" aria-hidden="true">{initial}</div>
      <div className="member-info">
        <h3 className="member-name">{user.name}</h3>
        {user.email ? (
          <a
            href={`mailto:${user.email}`}
            className="member-email"
            title={user.email}
            onClick={(e) => e.stopPropagation()}
          >
            <i className="fa-solid fa-envelope"></i>
            <span>{user.email}</span>
          </a>
        ) : (
          <span className="member-email" style={{ opacity: 0.7 }}>
            <i className="fa-solid fa-lock"></i>
            <span>პირადი ინფორმაცია დაფარულია</span>
          </span>
        )}
      </div>
    </div>
  );
}
