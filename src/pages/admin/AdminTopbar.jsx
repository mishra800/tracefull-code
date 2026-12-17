import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminTopbar.css';

const NAV = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: 'fa-th-large' },
  { to: '/admin/blogs', label: 'Blogs', icon: 'fa-pen-nib' },
  { to: '/admin/events', label: 'Events', icon: 'fa-calendar-alt' },
  { to: '/admin/news', label: 'News', icon: 'fa-newspaper' },
  { to: '/admin/users', label: 'Users', icon: 'fa-users' },
];

export default function AdminTopbar() {
  const { admin, logout } = useAuth();
  const name = admin?.username || 'Admin';

  return (
    <header className="atb">
      <div className="atb-inner">
        <Link to="/admin/dashboard" className="atb-brand" title="Dashboard">
          <img src="/assets/images/logoo.png" alt="Trace Network" />
          <span className="atb-tag">Admin</span>
        </Link>

        <nav className="atb-nav" aria-label="Admin sections">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} title={item.label} className={({ isActive }) => `atb-link${isActive ? ' is-active' : ''}`}>
              <i className={`fas ${item.icon}`} aria-hidden="true"></i>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="atb-account">
          <div className="atb-user" title={`Signed in as ${name}`}>
            <span className="atb-avatar" aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
            <span className="atb-user-text">
              <span className="atb-user-name">{name}</span>
              <span className="atb-user-role">Administrator</span>
            </span>
          </div>
          <Link to="/admin/security" className="atb-icon-btn" title="Security & 2FA" aria-label="Security and 2FA">
            <i className="fas fa-shield-alt"></i>
          </Link>
          <Link to="/admin/change-password" className="atb-icon-btn" title="Change password" aria-label="Change password">
            <i className="fas fa-key"></i>
          </Link>
          <button type="button" className="atb-logout" onClick={() => logout('manual')}>
            <i className="fas fa-sign-out-alt" aria-hidden="true"></i>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
