export default function UserCard({ user }) {
  const initial = user.name ? user.name.charAt(0).toUpperCase() : '?';

  return (
    <div className="member-card">
      <div className="member-pfp" aria-hidden="true">{initial}</div>
      <div className="member-info">
        <h3 className="member-name">{user.name}</h3>
        <a href={`mailto:${user.email}`} className="member-email" title={user.email}>
          <i className="fa-solid fa-envelope"></i>
          <span>{user.email}</span>
        </a>
      </div>
    </div>
  );
}
