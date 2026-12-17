import { useEffect, useRef, useState } from 'react';
import SEO from '../../components/SEO';
import {
  getRegisteredUsers,
  approveUser,
  toggleUserAccess,
  deleteUser,
  resetUserPassword
} from '../../utils/userAuth';
import AdminTopbar from './AdminTopbar';
import { formatDate } from './useAdminItems';
import './AdminContentList.css';
import './AdminUsers.css';

const STATUS = {
  pending: { label: 'Pending approval', icon: 'fa-hourglass-half' },
  active: { label: 'Active', icon: 'fa-check-circle' },
  deactivated: { label: 'Deactivated', icon: 'fa-ban' },
};

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'active', label: 'Active' },
  { key: 'deactivated', label: 'Deactivated' },
];

export default function AdminUsers() {
  const [users, setUsers] = useState(() => getRegisteredUsers());
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedUserForReset, setSelectedUserForReset] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [actionMsg, setActionMsg] = useState('');
  const msgTimer = useRef(null);

  useEffect(() => () => clearTimeout(msgTimer.current), []);

  const flash = (msg) => {
    setActionMsg(msg);
    clearTimeout(msgTimer.current);
    msgTimer.current = setTimeout(() => setActionMsg(''), 4000);
  };

  const handleApprove = (user) => {
    setUsers(approveUser(user.id));
    flash(`Approved ${user.fullName}. They can now sign in.`);
  };

  const handleToggleStatus = (user) => {
    const updated = toggleUserAccess(user.id);
    setUsers(updated);
    const nowActive = updated.find((u) => u.id === user.id)?.status === 'active';
    flash(`${user.fullName} is now ${nowActive ? 'active' : 'deactivated'}.`);
  };

  const handleDelete = (user) => {
    if (window.confirm(`Delete the account for "${user.fullName}"? This can't be undone.`)) {
      setUsers(deleteUser(user.id));
      flash(`Deleted the account for ${user.fullName}.`);
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!selectedUserForReset || !newPassword) return;
    setUsers(resetUserPassword(selectedUserForReset.id, newPassword));
    flash(`Password reset for ${selectedUserForReset.fullName}.`);
    setSelectedUserForReset(null);
    setNewPassword('');
  };

  const counts = users.reduce((acc, u) => {
    acc[u.status] = (acc[u.status] || 0) + 1;
    return acc;
  }, { all: users.length });

  const term = searchTerm.trim().toLowerCase();
  const filteredUsers = users.filter((u) => {
    if (filter !== 'all' && u.status !== filter) return false;
    if (!term) return true;
    return [u.fullName, u.email, u.company, u.phone].some((v) => (v || '').toLowerCase().includes(term));
  });

  return (
    <div className="acl acl-users">
      <SEO title="Certification Users | Trace Admin" description="Manage certification portal user accounts." />
      <AdminTopbar />

      <main className="acl-main">
        <header className="acl-head">
          <div className="acl-head-text">
            <span className="acl-head-icon" aria-hidden="true"><i className="fas fa-user-graduate"></i></span>
            <div>
              <h1 className="acl-title">Certification users</h1>
              <p className="acl-sub">
                {users.length} {users.length === 1 ? 'user' : 'users'}
                {counts.pending ? <> · <span className="aus-pending-text">{counts.pending} waiting for approval</span></> : null}
              </p>
            </div>
          </div>
        </header>

        {actionMsg && (
          <div className="aus-toast" role="status">
            <i className="fas fa-check-circle" aria-hidden="true"></i> {actionMsg}
          </div>
        )}

        <section className="acl-panel">
          <div className="acl-toolbar">
            <div className="aus-tabs" role="tablist" aria-label="Filter by status">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.key}
                  className={`aus-tab${filter === f.key ? ' is-active' : ''}`}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label}
                  <span className="aus-tab-count">{counts[f.key] || 0}</span>
                </button>
              ))}
            </div>
            <label className="acl-search aus-search">
              <i className="fas fa-search" aria-hidden="true"></i>
              <input
                type="search"
                placeholder="Search name, email, company or phone"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search users"
              />
              {searchTerm && (
                <button type="button" className="acl-clear" onClick={() => setSearchTerm('')} aria-label="Clear search">
                  <i className="fas fa-times"></i>
                </button>
              )}
            </label>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="acl-empty">
              <span className="acl-empty-icon" aria-hidden="true"><i className={`fas ${term ? 'fa-search' : 'fa-user-graduate'}`}></i></span>
              <h2>{term ? 'No matches' : filter === 'all' ? 'No users yet' : `No ${FILTERS.find((f) => f.key === filter).label.toLowerCase()} users`}</h2>
              <p>{term ? `Nothing matches "${searchTerm}".` : 'New registrations from the Certification page will appear here.'}</p>
            </div>
          ) : (
            <div className="aus-table-wrap">
              <table className="aus-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Company &amp; phone</th>
                    <th>Status</th>
                    <th>Registered</th>
                    <th>Password</th>
                    <th className="aus-th-actions">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => {
                    const status = STATUS[user.status] || STATUS.pending;
                    return (
                      <tr key={user.id} className={`aus-row is-${user.status}`}>
                        <td data-label="User">
                          <div className="aus-user">
                            <span className="aus-avatar" aria-hidden="true">{(user.fullName || '?').charAt(0).toUpperCase()}</span>
                            <div className="aus-user-text">
                              <span className="aus-name">{user.fullName}</span>
                              <a href={`mailto:${user.email}`} className="aus-email">{user.email}</a>
                            </div>
                          </div>
                        </td>
                        <td data-label="Company & phone">
                          <div className="aus-company">{user.company || '—'}</div>
                          <div className="aus-phone">{user.phone || '—'}</div>
                        </td>
                        <td data-label="Status">
                          <span className={`aus-status is-${user.status}`}>
                            <i className={`fas ${status.icon}`} aria-hidden="true"></i> {status.label}
                          </span>
                        </td>
                        <td data-label="Registered" className="aus-date">{formatDate(user.createdAt) || '—'}</td>
                        <td data-label="Password">
                          <span className="aus-pwd">
                            <code>••••••••</code>
                          </span>
                        </td>
                        <td data-label="Actions">
                          <div className="aus-actions">
                            {user.status === 'pending' ? (
                              <button type="button" className="acl-act aus-approve" onClick={() => handleApprove(user)}>
                                <i className="fas fa-check" aria-hidden="true"></i><span>Approve</span>
                              </button>
                            ) : (
                              <button type="button" className="acl-act" onClick={() => handleToggleStatus(user)}>
                                <i className={`fas ${user.status === 'active' ? 'fa-pause-circle' : 'fa-play-circle'}`} aria-hidden="true"></i>
                                <span>{user.status === 'active' ? 'Deactivate' : 'Activate'}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              className="acl-act"
                              onClick={() => { setSelectedUserForReset(user); setNewPassword(''); }}
                              title="Reset password"
                              aria-label={`Reset password for ${user.fullName}`}
                            >
                              <i className="fas fa-key" aria-hidden="true"></i>
                            </button>
                            <button
                              type="button"
                              className="acl-act acl-act-delete"
                              onClick={() => handleDelete(user)}
                              title="Delete account"
                              aria-label={`Delete ${user.fullName}`}
                            >
                              <i className="fas fa-trash-alt" aria-hidden="true"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {selectedUserForReset && (
        <div className="aus-overlay" onClick={() => setSelectedUserForReset(null)}>
          <div className="aus-modal" role="dialog" aria-modal="true" aria-labelledby="aus-modal-title" onClick={(e) => e.stopPropagation()}>
            <h2 id="aus-modal-title">Reset password</h2>
            <p>
              Set a new password for <strong>{selectedUserForReset.fullName}</strong> ({selectedUserForReset.email}).
            </p>
            <form onSubmit={handleResetPassword}>
              <label className="aus-field">
                <span>New password</span>
                <input
                  type="password"
                  placeholder="Enter a new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoFocus
                  required
                />
              </label>
              <div className="aus-modal-actions">
                <button type="button" className="acl-btn" onClick={() => setSelectedUserForReset(null)}>Cancel</button>
                <button type="submit" className="acl-btn acl-btn-primary">Save password</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
