import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { blogAPI, eventAPI, newsAPI } from '../../services/api';
import { getRegisteredUsers } from '../../utils/userAuth';
import SEO from '../../components/SEO';
import AdminTopbar from './AdminTopbar';
import './AdminDashboard.css';

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

const SECTIONS = [
  { key: 'blogs', label: 'Blog Posts', icon: 'fa-pen-nib', manage: '/admin/blogs', create: '/admin/blogs/create', createLabel: 'New post', edit: '/admin/blogs/edit/' },
  { key: 'events', label: 'Events', icon: 'fa-calendar-alt', manage: '/admin/events', create: '/admin/events/create', createLabel: 'New event', edit: '/admin/events/edit/' },
  { key: 'news', label: 'News & Press', icon: 'fa-newspaper', manage: '/admin/news', create: '/admin/news/create', createLabel: 'New article', edit: '/admin/news/edit/' },
];

const toList = (data) => (Array.isArray(data) ? data : data?.data || data?.rows || []);

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

export default function AdminDashboard() {
  const { admin } = useAuth();
  const [content, setContent] = useState({ blogs: null, events: null, news: null });
  const [loadError, setLoadError] = useState(false);
  const [users] = useState(() => getRegisteredUsers());

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled([blogAPI.getAll(), eventAPI.getAll(), newsAPI.getAll()]).then(([b, e, n]) => {
      if (cancelled) return;
      const pick = (r) => (r.status === 'fulfilled' ? toList(r.value) : []);
      setContent({ blogs: pick(b), events: pick(e), news: pick(n) });
      setLoadError([b, e, n].some((r) => r.status === 'rejected'));
    });
    return () => { cancelled = true; };
  }, []);

  const loading = content.blogs === null;
  const pendingUsers = users.filter((u) => u.status === 'pending' || !u.accessAllowed).length;

  const recent = loading
    ? []
    : SECTIONS.flatMap((s) => content[s.key].map((item) => ({ ...item, section: s })))
        .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
        .slice(0, 6);

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="adb">
      <SEO title="Admin Dashboard | Trace Network & Engineering" description="Admin dashboard for managing website content." />
      <AdminTopbar />

      <main className="adb-main">
        <section className="adb-head">
          <div>
            <p className="adb-date">{today}</p>
            <h1 className="adb-title">{greeting()}, {admin?.username || 'Admin'}</h1>
            <p className="adb-sub">Here's what's on the website right now.</p>
          </div>
          <div className="adb-head-actions">
            <Link to="/admin/blogs/create" className="adb-btn adb-btn-primary">
              <i className="fas fa-plus" aria-hidden="true"></i> New blog post
            </Link>
            <Link to="/admin/events/create" className="adb-btn">
              <i className="fas fa-plus" aria-hidden="true"></i> Event
            </Link>
            <Link to="/admin/news/create" className="adb-btn">
              <i className="fas fa-plus" aria-hidden="true"></i> News
            </Link>
          </div>
        </section>

        {loadError && (
          <div className="adb-alert" role="status">
            <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
            Some counts couldn't be loaded. The server may be waking up — refresh in a minute.
          </div>
        )}

        <section className="adb-cards" aria-label="Content overview">
          {SECTIONS.map((s) => {
            const items = content[s.key] || [];
            const recentCount = items.filter((i) => Date.now() - new Date(i.created_at) < THIRTY_DAYS).length;
            return (
              <article key={s.key} className={`adb-card adb-card-${s.key}`}>
                <div className="adb-card-top">
                  <span className="adb-card-icon" aria-hidden="true"><i className={`fas ${s.icon}`}></i></span>
                  <span className="adb-card-label">{s.label}</span>
                </div>
                <div className="adb-card-count">
                  {loading ? <span className="adb-skeleton" aria-label="Loading"></span> : items.length}
                </div>
                <p className="adb-card-meta">
                  {loading ? ' ' : recentCount ? `${recentCount} added in the last 30 days` : 'Nothing new in the last 30 days'}
                </p>
                <div className="adb-card-actions">
                  <Link to={s.manage} className="adb-link">Manage <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
                  <Link to={s.create} className="adb-link adb-link-muted"><i className="fas fa-plus" aria-hidden="true"></i> {s.createLabel}</Link>
                </div>
              </article>
            );
          })}

          <article className="adb-card adb-card-users">
            <div className="adb-card-top">
              <span className="adb-card-icon" aria-hidden="true"><i className="fas fa-user-graduate"></i></span>
              <span className="adb-card-label">Certification Users</span>
            </div>
            <div className="adb-card-count">{users.length}</div>
            <p className="adb-card-meta">
              {pendingUsers ? <span className="adb-pending">{pendingUsers} waiting for approval</span> : 'No pending approvals'}
            </p>
            <div className="adb-card-actions">
              <Link to="/admin/users" className="adb-link">{pendingUsers ? 'Review requests' : 'Manage'} <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
            </div>
          </article>
        </section>

        <section className="adb-grid">
          <div className="adb-panel">
            <div className="adb-panel-head">
              <h2>Recently added</h2>
            </div>
            {loading ? (
              <ul className="adb-recent">
                {[0, 1, 2, 3].map((i) => (
                  <li key={i} className="adb-recent-item"><span className="adb-skeleton adb-skeleton-line"></span></li>
                ))}
              </ul>
            ) : recent.length ? (
              <ul className="adb-recent">
                {recent.map((item) => (
                  <li key={`${item.section.key}-${item.id}`} className="adb-recent-item">
                    <span className={`adb-type adb-type-${item.section.key}`}>
                      <i className={`fas ${item.section.icon}`} aria-hidden="true"></i>
                    </span>
                    <div className="adb-recent-text">
                      <span className="adb-recent-title">{item.title}</span>
                      <span className="adb-recent-meta">{item.section.label} · {formatDate(item.created_at)}</span>
                    </div>
                    <Link to={`${item.section.edit}${item.id}`} className="adb-recent-edit">Edit</Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="adb-empty">No content yet. Create your first blog post to get started.</p>
            )}
          </div>

          <div className="adb-panel">
            <div className="adb-panel-head">
              <h2>Shortcuts</h2>
            </div>
            <ul className="adb-shortcuts">
              <li><a href="/" target="_blank" rel="noopener noreferrer"><i className="fas fa-globe" aria-hidden="true"></i> View live website <i className="fas fa-external-link-alt adb-ext" aria-hidden="true"></i></a></li>
              <li><a href="/blogs" target="_blank" rel="noopener noreferrer"><i className="fas fa-pen-nib" aria-hidden="true"></i> Public blogs page <i className="fas fa-external-link-alt adb-ext" aria-hidden="true"></i></a></li>
              <li><a href="/events" target="_blank" rel="noopener noreferrer"><i className="fas fa-calendar-alt" aria-hidden="true"></i> Public events page <i className="fas fa-external-link-alt adb-ext" aria-hidden="true"></i></a></li>
              <li><a href="/news" target="_blank" rel="noopener noreferrer"><i className="fas fa-newspaper" aria-hidden="true"></i> Public news page <i className="fas fa-external-link-alt adb-ext" aria-hidden="true"></i></a></li>
              <li><Link to="/admin/change-password"><i className="fas fa-key" aria-hidden="true"></i> Change password</Link></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="adb-footer">
        © 2006–{new Date().getFullYear()} Trace Network &amp; Engineering Pvt Ltd
      </footer>
    </div>
  );
}
