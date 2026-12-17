import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminTopbar from './AdminTopbar';
import './AdminContentList.css';

// Shared list page for admin Blogs / Events / News.
// Each page owns its data loading and delete call; this renders the layout.
export default function AdminContentList({
  section,
  title,
  subtitle,
  icon,
  noun,
  items,
  loading,
  error,
  onRetry,
  createTo,
  createLabel,
  searchPlaceholder,
  getSearchText,
  getImage,
  getExcerpt,
  getMeta,
  getBadge,
  editTo,
  getView,
  onDelete,
}) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [deletingId, setDeletingId] = useState(null);

  const q = query.trim().toLowerCase();
  const visible = items
    .filter((item) => !q || getSearchText(item).toLowerCase().includes(q))
    .sort((a, b) => {
      if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
      const diff = new Date(b.created_at || 0) - new Date(a.created_at || 0);
      return sortBy === 'oldest' ? -diff : diff;
    });

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}"? This can't be undone.`)) return;
    setDeletingId(item.id);
    try {
      await onDelete(item);
    } finally {
      setDeletingId(null);
    }
  };

  const countText = `${items.length} ${items.length === 1 ? noun[0] : noun[1]}`;

  return (
    <div className={`acl acl-${section}`}>
      <AdminTopbar />

      <main className="acl-main">
        <header className="acl-head">
          <div className="acl-head-text">
            <span className="acl-head-icon" aria-hidden="true"><i className={`fas ${icon}`}></i></span>
            <div>
              <h1 className="acl-title">{title}</h1>
              <p className="acl-sub">{loading ? 'Loading…' : subtitle || countText}</p>
            </div>
          </div>
          <Link to={createTo} className="acl-btn acl-btn-primary">
            <i className="fas fa-plus" aria-hidden="true"></i> {createLabel}
          </Link>
        </header>

        {error && (
          <div className="acl-alert" role="alert">
            <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
            <span>{error}</span>
            {onRetry && <button type="button" onClick={onRetry}>Try again</button>}
          </div>
        )}

        <section className="acl-panel">
          <div className="acl-toolbar">
            <label className="acl-search">
              <i className="fas fa-search" aria-hidden="true"></i>
              <input
                type="search"
                placeholder={searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={searchPlaceholder}
              />
              {query && (
                <button type="button" className="acl-clear" onClick={() => setQuery('')} aria-label="Clear search">
                  <i className="fas fa-times"></i>
                </button>
              )}
            </label>
            <div className="acl-toolbar-right">
              {!loading && q && (
                <span className="acl-result-count">{visible.length} of {items.length}</span>
              )}
              <select className="acl-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort by">
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title A–Z</option>
              </select>
            </div>
          </div>

          {loading ? (
            <ul className="acl-list" aria-busy="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <li key={i} className="acl-row">
                  <span className="acl-thumb acl-skeleton"></span>
                  <div className="acl-body">
                    <span className="acl-skeleton acl-skeleton-title"></span>
                    <span className="acl-skeleton acl-skeleton-text"></span>
                  </div>
                </li>
              ))}
            </ul>
          ) : visible.length ? (
            <ul className="acl-list">
              {visible.map((item) => {
                const image = getImage?.(item);
                const excerpt = getExcerpt?.(item);
                const badge = getBadge?.(item);
                const view = getView?.(item);
                const meta = (getMeta?.(item) || []).filter(Boolean);
                return (
                  <li key={item.id} className={`acl-row${deletingId === item.id ? ' is-deleting' : ''}`}>
                    <div className="acl-thumb">
                      {image ? (
                        <img src={image} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                      ) : (
                        <i className={`fas ${icon}`} aria-hidden="true"></i>
                      )}
                    </div>

                    <div className="acl-body">
                      <div className="acl-row-title">
                        {badge && <span className="acl-badge">{badge}</span>}
                        <Link to={editTo(item)} className="acl-name">{item.title}</Link>
                      </div>
                      {excerpt && <p className="acl-excerpt">{excerpt}</p>}
                      {meta.length > 0 && (
                        <ul className="acl-meta">
                          {meta.map((m) => (
                            <li key={m.icon + m.text}><i className={`fas ${m.icon}`} aria-hidden="true"></i> {m.text}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="acl-actions">
                      {view && (
                        view.external ? (
                          <a href={view.href} target="_blank" rel="noopener noreferrer" className="acl-act" title={view.label}>
                            <i className="fas fa-external-link-alt" aria-hidden="true"></i><span>{view.label}</span>
                          </a>
                        ) : (
                          <Link to={view.href} target="_blank" className="acl-act" title={view.label}>
                            <i className="fas fa-eye" aria-hidden="true"></i><span>{view.label}</span>
                          </Link>
                        )
                      )}
                      <Link to={editTo(item)} className="acl-act acl-act-edit" title="Edit">
                        <i className="fas fa-pen" aria-hidden="true"></i><span>Edit</span>
                      </Link>
                      <button
                        type="button"
                        className="acl-act acl-act-delete"
                        onClick={() => handleDelete(item)}
                        disabled={deletingId === item.id}
                        title="Delete"
                        aria-label={`Delete ${item.title}`}
                      >
                        <i className={`fas ${deletingId === item.id ? 'fa-spinner fa-spin' : 'fa-trash-alt'}`} aria-hidden="true"></i>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="acl-empty">
              <span className="acl-empty-icon" aria-hidden="true"><i className={`fas ${q ? 'fa-search' : icon}`}></i></span>
              <h2>{q ? 'No matches' : `No ${noun[1]} yet`}</h2>
              <p>{q ? `Nothing matches "${query}". Try a different search.` : `Create your first ${noun[0]} to see it here.`}</p>
              {q ? (
                <button type="button" className="acl-btn" onClick={() => setQuery('')}>Clear search</button>
              ) : (
                <Link to={createTo} className="acl-btn acl-btn-primary"><i className="fas fa-plus" aria-hidden="true"></i> {createLabel}</Link>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
