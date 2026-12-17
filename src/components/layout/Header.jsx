import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import ThemeSwitch from '../ui/ThemeSwitch';
import { getToken, getStoredUser } from '../../services/api';

const baseNavLinks = [
  { to: '/', label: 'მთავარი', end: true },
  { to: '/about', label: 'ჩემს შესახებ' },
  { to: '/projects', label: 'პროექტები' },
  { to: '/team', label: 'თანამშრომლები' },
  { to: '/comments', label: 'კომენტარები' },
  { to: '/contact', label: 'კონტაქტი' },
];

const subtitleMap = {
  '/': [{ color: 'blue', text: 'AI & ვებ-დეველოპერი' }],
  '/home': [{ color: 'blue', text: 'AI & ვებ-დეველოპერი' }],
  '/about': [{ color: 'yellow', text: '15 წლის' }, { color: 'green', text: 'AI & ვებ-დეველოპერი' }],
  '/projects': [{ color: 'yellow', text: '15 წლის' }, { color: 'purple', text: 'პროექტები & AI კოდი' }],
  '/team': [{ color: 'yellow', text: '15 წლის' }, { color: 'green', text: 'AI & ვებ-დეველოპერი' }],
  '/comments': [{ color: 'yellow', text: '15 წლის' }, { color: 'purple', text: 'კომენტარები & შეფასებები' }],
  '/contact': [{ color: 'yellow', text: '15 წლის' }, { color: 'green', text: 'საკონტაქტო გვერდი' }],
  '/auth': [{ color: 'blue', text: 'ავტორიზაცია & რეგისტრაცია' }],
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authUser, setAuthUser] = useState(() => (getToken() ? getStoredUser() : null));
  const location = useLocation();
  const badges = !authUser
    ? subtitleMap['/auth']
    : subtitleMap[location.pathname] || subtitleMap['/'];

  useEffect(() => {
    const syncAuth = () => {
      setAuthUser(getToken() ? getStoredUser() : null);
    };
    window.addEventListener('auth-change', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('auth-change', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  const navLinks = authUser
    ? [
        ...baseNavLinks,
        {
          to: '/auth',
          label: `${
            authUser.rank === 'admin'
              ? 'Admin'
              : authUser.rank === 'viewer'
                ? 'Viewer'
                : 'პროფილი'
          } (${authUser.name?.split(' ')[0] || 'User'})`,
        },
      ]
    : [];

  return (
    <header id="header" className="site-header sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-slate-200 shadow-sm">
      <div className="container mx-auto header-top flex items-center justify-between gap-4">
        <div className="brand-wrapper flex flex-col gap-1">
          <h1 className="site-title text-2xl md:text-3xl font-bold text-slate-900">
            <Link to="/" className="brand-link">დიტო მერებაშვილი</Link>
          </h1>
          <p className="site-subtitle text-xs sm:text-sm text-slate-600 flex flex-wrap items-center gap-2">
            {badges.map((b, i) => (
              <span key={i} className={`badge badge-${b.color}`}>{b.text}</span>
            ))}
            <span className="hidden sm:inline">თბილისი, საქართველო</span>
          </p>
        </div>

        <ThemeSwitch />

        {authUser && (
          <>
            <button
              type="button"
              id="burger-btn"
              className={`burger-btn md:hidden${menuOpen ? ' is-open' : ''}`}
              aria-label="ნავიგაციის მენიუ"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(prev => !prev)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="burger-svg" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path className="burger-bar burger-bar-1" d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160Z"/>
                <path className="burger-bar burger-bar-2" d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320Z"/>
                <path className="burger-bar burger-bar-3" d="M544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480Z"/>
              </svg>
            </button>

            <nav
              id="main-nav"
              className={`nav-bar ${menuOpen ? '' : 'hidden '}md:flex items-center`}
              aria-label="მთავარი ნავიგაცია"
            >
              <ul className="nav-list flex items-center gap-1 bg-slate-50 border border-slate-200 p-1.5 rounded-full">
                {navLinks.map(({ to, label, end }) => (
                  <li key={to} className="nav-item">
                    <NavLink
                      to={to}
                      end={end}
                      className={({ isActive }) =>
                        `nav-link${isActive ? ' nav-link-active' : ''}`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
