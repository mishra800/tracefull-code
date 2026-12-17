import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import SEO from '../../components/SEO';
import AdminTopbar from './AdminTopbar';
import './AdminContentList.css';
import './AdminSecurity.css';

const EVENT_LABELS = {
  login_success: 'Signed in',
  mfa_login_success: 'Signed in (2FA)',
  login_failed: 'Failed password attempt',
  login_captcha_failed: 'Failed CAPTCHA check',
  login_blocked_locked: 'Blocked (Account locked)',
  login_blocked_inactive: 'Blocked (Disabled account)',
  account_locked: 'Account locked (Too many failures)',
  mfa_challenge_issued: '2FA challenge issued',
  mfa_failed: 'Failed 2FA attempt',
  logout: 'Signed out',
  logout_inactivity: 'Auto-signed out (5m idle)',
  logout_all_sessions: 'Signed out all devices',
  password_changed: 'Password changed',
  password_change_failed: 'Password change failed',
  password_change_otp_sent: 'Password change OTP sent',
  password_change_otp_failed: 'Password change OTP rejected',
  password_reset_otp_sent: 'Password reset OTP sent',
  password_reset_success: 'Password set / reset via OTP',
  password_reset_failed: 'Password reset OTP failed',
  team_admins_provisioned: 'Team admin accounts synced',
  team_admin_password_reset_default: 'Team admin reset to default password',
  team_admin_role_updated: 'Admin RBAC role updated',
  team_admin_email_updated: 'Admin email address updated',
  waf_blocked: 'Application WAF blocked attack',
  mfa_totp_enabled: 'Authenticator 2FA enabled',
  mfa_email_enabled: 'Email OTP 2FA enabled',
  mfa_disabled: '2FA disabled',
  mfa_recovery_codes_regenerated: 'Recovery codes regenerated',
  security_email_updated: 'Alert email updated',
};

export default function AdminSecurity() {
  const { admin, refreshAdmin, logoutAll } = useAuth();
  const [logs, setLogs] = useState([]);
  const [logsSchemaReady, setLogsSchemaReady] = useState(true);
  const [loadingLogs, setLoadingLogs] = useState(true);

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [recoveryCodes, setRecoveryCodes] = useState([]);

  // Alert Email State (null until edited by user, falling back to admin.email)
  const [alertEmail, setAlertEmail] = useState(null);
  const [emailPassword, setEmailPassword] = useState('');
  const [savingEmail, setSavingEmail] = useState(false);

  // TOTP Setup State
  const [totpSetup, setTotpSetup] = useState(null);
  const [totpQrDataUrl, setTotpQrDataUrl] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [totpPassword, setTotpPassword] = useState('');
  const [busyTotp, setBusyTotp] = useState(false);

  // Email 2FA Setup State
  const [mfaEmail, setMfaEmail] = useState(null);
  const [mfaEmailPwd, setMfaEmailPwd] = useState('');
  const [emailOtpSentTo, setEmailOtpSentTo] = useState('');
  const [emailOtpCode, setEmailOtpCode] = useState('');
  const [busyEmailMfa, setBusyEmailMfa] = useState(false);

  // Disable / Regenerate Recovery State
  const [disablePwd, setDisablePwd] = useState('');
  const [disableCode, setDisableCode] = useState('');
  const [regenPwd, setRegenPwd] = useState('');
  const [busyManage, setBusyManage] = useState(false);

  // Team Admin Directory & Alert Recipients (loaded dynamically from Supabase)
  const [teamAdmins, setTeamAdmins] = useState([]);
  const [teamAlertEmails, setTeamAlertEmails] = useState([]);
  const [loadingTeam, setLoadingTeam] = useState(true);
  const [provisioningTeam, setProvisioningTeam] = useState(false);
  const [resettingUser, setResettingUser] = useState('');
  const [updatingRoleUser, setUpdatingRoleUser] = useState('');
  const [editingEmailUser, setEditingEmailUser] = useState('');
  const [editingEmailValue, setEditingEmailValue] = useState('');
  const [savingTeamEmail, setSavingTeamEmail] = useState(false);
  const [wafEvents, setWafEvents] = useState([]);
  const [loadingWaf, setLoadingWaf] = useState(true);

  const effectiveAlertEmail = alertEmail !== null ? alertEmail : (admin?.email || '');
  const effectiveMfaEmail = mfaEmail !== null ? mfaEmail : (admin?.email || '');

  const loadLogs = useCallback(async () => {
    setLoadingLogs(true);
    try {
      const res = await authAPI.getAuditLogs();
      setLogs(res.logs || []);
      setLogsSchemaReady(res.schemaReady !== false);
    } catch {
      setLogs([]);
    } finally {
      setLoadingLogs(false);
    }
  }, []);

  const loadTeamAdmins = useCallback(async () => {
    setLoadingTeam(true);
    try {
      const res = await authAPI.getTeamAdmins();
      setTeamAdmins(res.admins || []);
      setTeamAlertEmails(res.teamAlertEmails || []);
    } catch {
      setTeamAdmins([]);
    } finally {
      setLoadingTeam(false);
    }
  }, []);

  const loadWafEvents = useCallback(async () => {
    setLoadingWaf(true);
    try {
      const res = await authAPI.getWafEvents();
      setWafEvents(res.events || []);
    } catch {
      setWafEvents([]);
    } finally {
      setLoadingWaf(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled([authAPI.getAuditLogs(), authAPI.getTeamAdmins(), authAPI.getWafEvents()])
      .then(([logsResult, teamResult, wafResult]) => {
        if (cancelled) return;
        if (logsResult.status === 'fulfilled') {
          setLogs(logsResult.value.logs || []);
          setLogsSchemaReady(logsResult.value.schemaReady !== false);
        } else {
          setLogs([]);
        }
        if (teamResult.status === 'fulfilled') {
          const res = teamResult.value;
          setTeamAdmins(res.admins || []);
          setTeamAlertEmails(res.teamAlertEmails || []);
        }
        if (wafResult.status === 'fulfilled') {
          setWafEvents(wafResult.value.events || []);
        } else {
          setWafEvents([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingLogs(false);
          setLoadingTeam(false);
          setLoadingWaf(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleProvisionTeamAdmins = async () => {
    clearBanners();
    setProvisioningTeam(true);
    try {
      const res = await authAPI.provisionTeamAdmins();
      setTeamAdmins(res.admins || []);
      setTeamAlertEmails(res.teamAlertEmails || []);
      const syncedCount = (res.updated || []).length;
      setSuccessMsg(`Synced ${syncedCount} admin account(s), cleared locks, and verified Email OTP settings.`);
      await loadLogs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to sync admin accounts.');
    } finally {
      setProvisioningTeam(false);
    }
  };

  const handleResetTeamDefault = async (targetUsername) => {
    if (!window.confirm(`Unlock ${targetUsername} and send a password reset OTP to their registered email?`)) {
      return;
    }
    clearBanners();
    setResettingUser(targetUsername);
    try {
      const res = await authAPI.resetTeamAdminDefault(targetUsername);
      setTeamAdmins(res.admins || []);
      setSuccessMsg(`${targetUsername} was unlocked and a password reset OTP was sent to ${res.email}.`);
      await loadLogs();
    } catch (err) {
      setError(err.response?.data?.message || `Failed to unlock and reset ${targetUsername}.`);
    } finally {
      setResettingUser('');
    }
  };

  const handleRoleChange = async (targetUsername, nextRole) => {
    clearBanners();
    setUpdatingRoleUser(targetUsername);
    try {
      const res = await authAPI.updateTeamAdminRole({ username: targetUsername, role: nextRole });
      setTeamAdmins(res.admins || []);
      setSuccessMsg(`Updated ${targetUsername}'s role to ${nextRole}.`);
      await loadLogs();
    } catch (err) {
      setError(err.response?.data?.message || `Failed to update role for ${targetUsername}.`);
    } finally {
      setUpdatingRoleUser('');
    }
  };

  const handleStartEditEmail = (username, currentEmail) => {
    clearBanners();
    setEditingEmailUser(username);
    setEditingEmailValue(currentEmail || '');
  };

  const handleSaveTeamEmail = async (e, targetUsername) => {
    e.preventDefault();
    clearBanners();
    setSavingTeamEmail(true);
    try {
      const res = await authAPI.updateTeamAdminEmail({
        username: targetUsername,
        email: editingEmailValue.trim(),
      });
      setTeamAdmins(res.admins || []);
      if (Array.isArray(res.teamAlertEmails) && res.teamAlertEmails.length) {
        setTeamAlertEmails(res.teamAlertEmails);
      }
      setEditingEmailUser('');
      setEditingEmailValue('');
      if (String(targetUsername).toLowerCase() === String(admin?.username || '').toLowerCase()) {
        await refreshAdmin().catch(() => {});
      }
      setSuccessMsg(`Updated email address for ${targetUsername} to ${res.email}. Login OTPs and alerts will now use the new email.`);
      await loadLogs();
    } catch (err) {
      setError(err.response?.data?.message || `Failed to update email for ${targetUsername}.`);
    } finally {
      setSavingTeamEmail(false);
    }
  };

  const handleExportAuditCsv = () => {
    const headers = ['Time', 'Event', 'Status', 'Username', 'IP Address', 'Device / Browser'];
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = logs.map((entry) => [
      entry.created_at || '',
      EVENT_LABELS[entry.event_type] || entry.event_type || '',
      entry.success ? 'Success' : 'Blocked / Failed',
      entry.username || '',
      entry.ip_address || '',
      entry.user_agent || '',
    ].map(escapeCsv).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `trace-security-audit-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const clearBanners = () => {
    setError('');
    setSuccessMsg('');
  };

  const handleSaveAlertEmail = async (e) => {
    e.preventDefault();
    clearBanners();
    setSavingEmail(true);
    try {
      await authAPI.updateSecurityEmail({ email: effectiveAlertEmail, currentPassword: emailPassword });
      setEmailPassword('');
      await refreshAdmin();
      await loadLogs();
      setSuccessMsg('Security alert email updated.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update security email.');
    } finally {
      setSavingEmail(false);
    }
  };

  const handleStartTotp = async () => {
    clearBanners();
    setBusyTotp(true);
    try {
      const data = await authAPI.setupTotp();
      const qrUrl = await QRCode.toDataURL(data.otpauthUrl, { width: 200, margin: 2 });
      setTotpSetup(data);
      setTotpQrDataUrl(qrUrl);
      setTotpCode('');
      setTotpPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not start authenticator setup.');
    } finally {
      setBusyTotp(false);
    }
  };

  const handleConfirmTotp = async (e) => {
    e.preventDefault();
    clearBanners();
    setBusyTotp(true);
    try {
      const res = await authAPI.confirmTotp({ currentPassword: totpPassword, code: totpCode });
      setTotpSetup(null);
      setTotpQrDataUrl('');
      setTotpCode('');
      setTotpPassword('');
      setRecoveryCodes(res.recoveryCodes || []);
      setSuccessMsg(res.message || 'Authenticator 2FA enabled.');
      await refreshAdmin();
      await loadLogs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to verify authenticator code.');
    } finally {
      setBusyTotp(false);
    }
  };

  const handleSendEmailMfaSetup = async (e) => {
    e.preventDefault();
    clearBanners();
    setBusyEmailMfa(true);
    try {
      const res = await authAPI.setupEmailMfa({ email: effectiveMfaEmail, currentPassword: mfaEmailPwd });
      setEmailOtpSentTo(res.maskedEmail || effectiveMfaEmail);
      setMfaEmailPwd('');
      setSuccessMsg(res.message || 'Verification code sent to your email.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send verification email.');
    } finally {
      setBusyEmailMfa(false);
    }
  };

  const handleConfirmEmailMfa = async (e) => {
    e.preventDefault();
    clearBanners();
    setBusyEmailMfa(true);
    try {
      const res = await authAPI.confirmEmailMfa({ code: emailOtpCode });
      setEmailOtpSentTo('');
      setEmailOtpCode('');
      setRecoveryCodes(res.recoveryCodes || []);
      setSuccessMsg(res.message || 'Email 2FA enabled.');
      await refreshAdmin();
      await loadLogs();
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid verification code.');
    } finally {
      setBusyEmailMfa(false);
    }
  };

  const handleSendDisableOtp = async () => {
    clearBanners();
    setBusyManage(true);
    try {
      const res = await authAPI.sendActionOtp();
      setSuccessMsg(`Verification code sent to ${res.maskedEmail || 'your email'}.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send verification code.');
    } finally {
      setBusyManage(false);
    }
  };

  const handleDisableMfa = async (e) => {
    e.preventDefault();
    clearBanners();
    setBusyManage(true);
    try {
      const res = await authAPI.disableMfa({ currentPassword: disablePwd, code: disableCode });
      setDisablePwd('');
      setDisableCode('');
      setRecoveryCodes([]);
      setSuccessMsg(res.message || 'Two-factor authentication disabled.');
      await refreshAdmin();
      await loadLogs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to disable 2FA.');
    } finally {
      setBusyManage(false);
    }
  };

  const handleRegenerateCodes = async (e) => {
    e.preventDefault();
    clearBanners();
    setBusyManage(true);
    try {
      const res = await authAPI.regenerateRecoveryCodes({ currentPassword: regenPwd });
      setRegenPwd('');
      setRecoveryCodes(res.recoveryCodes || []);
      setSuccessMsg('New backup recovery codes generated. Previous codes are now invalid.');
      await refreshAdmin();
      await loadLogs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to regenerate recovery codes.');
    } finally {
      setBusyManage(false);
    }
  };

  const handleLogoutAll = async () => {
    if (window.confirm('Sign out every active admin session across all browsers and devices?')) {
      await logoutAll();
    }
  };

  const formatTimestamp = (ts) => {
    if (!ts) return '—';
    return new Date(ts).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="acl asec">
      <SEO title="Security & 2FA | Trace Admin" description="Manage admin two-factor authentication, sessions, and audit logs." robots="noindex, nofollow" />
      <AdminTopbar />

      <main className="acl-main">
        <header className="acl-head">
          <div className="acl-head-text">
            <span className="acl-head-icon" aria-hidden="true"><i className="fas fa-shield-alt"></i></span>
            <div>
              <h1 className="acl-title">Security &amp; Two-Factor Authentication</h1>
              <p className="acl-sub">
                Signed in as <strong>{admin?.username}</strong>
                {admin?.lastLoginIp ? ` · Last IP: ${admin.lastLoginIp}` : ''}
                {admin?.lastLoginAt ? ` · Last login: ${formatTimestamp(admin.lastLoginAt)}` : ''}
              </p>
            </div>
          </div>
          <div className="asec-head-actions">
            <Link to="/admin/change-password" className="acl-btn">
              <i className="fas fa-key"></i> Change Password
            </Link>
            <button type="button" className="acl-btn asec-btn-danger" onClick={handleLogoutAll}>
              <i className="fas fa-sign-out-alt"></i> Sign Out All Devices
            </button>
          </div>
        </header>

        {(!admin?.schemaReady || !logsSchemaReady) && (
          <div className="asec-banner asec-banner-warn" role="alert">
            <i className="fas fa-exclamation-triangle"></i>
            <div>
              <strong>Database security migration pending:</strong> Run <code>supabase-admin-security.sql</code> in the Supabase SQL Editor to enable 2FA, account lockout, session revocation, and audit logging.
            </div>
          </div>
        )}

        {error && (
          <div className="asec-banner asec-banner-error" role="alert">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="asec-banner asec-banner-success" role="status">
            <i className="fas fa-check-circle"></i>
            <span>{successMsg}</span>
          </div>
        )}

        {recoveryCodes.length > 0 && (
          <section className="asec-recovery-box" aria-label="Backup recovery codes">
            <h3><i className="fas fa-life-ring"></i> Save Your Backup Recovery Codes</h3>
            <p>Each code can be used <strong>once</strong> to sign in if you lose access to your authenticator app or email. Store them in a password manager — they will not be shown again.</p>
            <div className="asec-recovery-grid">
              {recoveryCodes.map((code) => (
                <code key={code}>{code}</code>
              ))}
            </div>
            <button
              type="button"
              className="acl-btn"
              onClick={() => {
                navigator.clipboard?.writeText(recoveryCodes.join('\n'));
                setSuccessMsg('Recovery codes copied to clipboard.');
              }}
            >
              <i className="fas fa-copy"></i> Copy All Codes
            </button>
          </section>
        )}

        <div className="asec-grid">
          {/* Two-Factor Authentication Card */}
          <section className="acl-panel asec-card">
            <div className="asec-card-head">
              <div>
                <h2>Two-Factor Authentication (2FA)</h2>
                <p>Require a second verification step when signing in.</p>
              </div>
              <span className={`asec-badge ${admin?.mfaEnabled ? 'is-on' : 'is-off'}`}>
                {admin?.mfaEnabled ? `Enabled (${admin.mfaType === 'email' ? 'Email OTP' : 'Authenticator App'})` : 'Disabled'}
              </span>
            </div>

            {!admin?.mfaEnabled ? (
              <div className="asec-mfa-options">
                <div className="asec-subbox">
                  <h3><i className="fas fa-mobile-alt"></i> Option 1: Authenticator App (Recommended)</h3>
                  <p>Works offline with Google Authenticator, Microsoft Authenticator, Authy, or 1Password.</p>
                  {!totpSetup ? (
                    <button type="button" className="acl-btn acl-btn-primary" onClick={handleStartTotp} disabled={busyTotp}>
                      {busyTotp ? 'Generating...' : 'Set Up Authenticator App'}
                    </button>
                  ) : (
                    <form onSubmit={handleConfirmTotp} className="asec-form">
                      <div className="asec-qr-row">
                        {totpQrDataUrl && <img src={totpQrDataUrl} alt="Scan QR code with authenticator app" className="asec-qr-img" />}
                        <div className="asec-qr-meta">
                          <p>1. Scan this QR code with your authenticator app, or enter the manual key:</p>
                          <code className="asec-secret">{totpSetup.secret}</code>
                        </div>
                      </div>
                      <label className="asec-field">
                        <span>2. Current Password</span>
                        <input
                          type="password"
                          value={totpPassword}
                          onChange={(e) => setTotpPassword(e.target.value)}
                          placeholder="Enter current admin password"
                          required
                        />
                      </label>
                      <label className="asec-field">
                        <span>3. 6-Digit Authenticator Code</span>
                        <input
                          type="text"
                          value={totpCode}
                          onChange={(e) => setTotpCode(e.target.value)}
                          placeholder="000000"
                          inputMode="numeric"
                          required
                        />
                      </label>
                      <div className="asec-row-btns">
                        <button type="submit" className="acl-btn acl-btn-primary" disabled={busyTotp}>
                          {busyTotp ? 'Verifying...' : 'Verify & Enable'}
                        </button>
                        <button type="button" className="acl-btn" onClick={() => setTotpSetup(null)}>
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                <div className="asec-subbox">
                  <h3><i className="fas fa-envelope"></i> Option 2: Email One-Time Code</h3>
                  <p>Receive a 6-digit login verification code via email each time you sign in.</p>
                  {!emailOtpSentTo ? (
                    <form onSubmit={handleSendEmailMfaSetup} className="asec-form">
                      <label className="asec-field">
                        <span>Admin Email Address</span>
                        <input
                          type="email"
                          value={effectiveMfaEmail}
                          onChange={(e) => setMfaEmail(e.target.value)}
                          placeholder="user@company.com"
                          required
                        />
                      </label>
                      <label className="asec-field">
                        <span>Current Password</span>
                        <input
                          type="password"
                          value={mfaEmailPwd}
                          onChange={(e) => setMfaEmailPwd(e.target.value)}
                          placeholder="Enter current admin password"
                          required
                        />
                      </label>
                      <button type="submit" className="acl-btn" disabled={busyEmailMfa}>
                        {busyEmailMfa ? 'Sending...' : 'Send Verification Code'}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleConfirmEmailMfa} className="asec-form">
                      <p>Enter the 6-digit code sent to <strong>{emailOtpSentTo}</strong>:</p>
                      <label className="asec-field">
                        <span>6-Digit Code</span>
                        <input
                          type="text"
                          value={emailOtpCode}
                          onChange={(e) => setEmailOtpCode(e.target.value)}
                          placeholder="000000"
                          inputMode="numeric"
                          required
                        />
                      </label>
                      <div className="asec-row-btns">
                        <button type="submit" className="acl-btn acl-btn-primary" disabled={busyEmailMfa}>
                          {busyEmailMfa ? 'Confirming...' : 'Confirm & Enable'}
                        </button>
                        <button type="button" className="acl-btn" onClick={() => setEmailOtpSentTo('')}>
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            ) : (
              <div className="asec-mfa-options">
                <div className="asec-subbox">
                  <h3>Backup Recovery Codes</h3>
                  <p>You currently have <strong>{admin?.recoveryCodesRemaining ?? 0}</strong> unused recovery code(s).</p>
                  <form onSubmit={handleRegenerateCodes} className="asec-form">
                    <label className="asec-field">
                      <span>Current Password (to regenerate codes)</span>
                      <input
                        type="password"
                        value={regenPwd}
                        onChange={(e) => setRegenPwd(e.target.value)}
                        placeholder="Enter current password"
                        required
                      />
                    </label>
                    <button type="submit" className="acl-btn" disabled={busyManage}>
                      Generate New Recovery Codes
                    </button>
                  </form>
                </div>

                <div className="asec-subbox asec-subbox-danger">
                  <h3>Disable Two-Factor Authentication</h3>
                  <p>Not recommended. Requires your password and a valid 2FA or recovery code.</p>
                  <form onSubmit={handleDisableMfa} className="asec-form">
                    <label className="asec-field">
                      <span>Current Password</span>
                      <input
                        type="password"
                        value={disablePwd}
                        onChange={(e) => setDisablePwd(e.target.value)}
                        placeholder="Enter current password"
                        required
                      />
                    </label>
                    <label className="asec-field">
                      <span>{admin.mfaType === 'email' ? 'Email OTP or Recovery Code' : 'Authenticator or Recovery Code'}</span>
                      <input
                        type="text"
                        value={disableCode}
                        onChange={(e) => setDisableCode(e.target.value)}
                        placeholder="6-digit code or XXXX-XXXX"
                        required
                      />
                    </label>
                    <div className="asec-row-btns">
                      {admin.mfaType === 'email' && (
                        <button type="button" className="acl-btn" onClick={handleSendDisableOtp} disabled={busyManage}>
                          Send Email Code
                        </button>
                      )}
                      <button type="submit" className="acl-btn asec-btn-danger" disabled={busyManage}>
                        Disable 2FA
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </section>

          {/* Security Alert Email Card */}
          <section className="acl-panel asec-card">
            <div className="asec-card-head">
              <div>
                <h2>Account &amp; Security Alert Email</h2>
                <p>Receives your login OTPs, password reset/change OTPs, and security alerts (shared on lockouts with Main ID + team).</p>
              </div>
            </div>
            <form onSubmit={handleSaveAlertEmail} className="asec-form">
              <label className="asec-field">
                <span>Alert Recipient Email</span>
                <input
                  type="email"
                  value={effectiveAlertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  placeholder="security@company.com"
                  required
                />
              </label>
              <label className="asec-field">
                <span>Current Password</span>
                <input
                  type="password"
                  value={emailPassword}
                  onChange={(e) => setEmailPassword(e.target.value)}
                  placeholder="Enter current admin password"
                  required
                />
              </label>
              <button type="submit" className="acl-btn acl-btn-primary" disabled={savingEmail}>
                {savingEmail ? 'Saving...' : 'Save Alert Email'}
              </button>
            </form>

            <div className="asec-subbox" style={{ marginTop: 18 }}>
              <h3>Team Security Alert Recipients</h3>
              <p className="asec-muted">
                Security notifications (account lockouts, repeated attempts on locked accounts, password resets/changes, 2FA updates, and logins from new IPs) are automatically delivered to the Main Admin ID and all 3 team addresses below:
              </p>
              <div className="asec-team-alert-list">
                {teamAdmins.filter((a) => a.is_active !== false && a.email).length > 0 ? (
                  teamAdmins
                    .filter((a) => a.is_active !== false && a.email)
                    .map((a) => (
                      <div key={a.id || a.username} className="asec-team-alert-chip">
                        <span className="asec-team-alert-name">{a.username}</span>
                        <code>{a.email}</code>
                        <span className="asec-status is-ok">Alert Enabled</span>
                      </div>
                    ))
                ) : (
                  <p className="asec-muted">No active alert emails configured yet.</p>
                )}
                {teamAlertEmails
                  .filter((mail) => !teamAdmins.some((a) => String(a.email || '').toLowerCase() === mail.toLowerCase()))
                  .map((mail) => (
                    <div key={mail} className="asec-team-alert-chip">
                      <span className="asec-team-alert-name">Alert CC</span>
                      <code>{mail}</code>
                      <span className="asec-status is-ok">Alert Enabled</span>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        </div>

        {/* Team Admin Accounts Card */}
        <section className="acl-panel asec-logs-panel" style={{ marginBottom: 24 }}>
          <div className="asec-card-head">
            <div>
              <h2>Admin Team Accounts</h2>
              <p>
                Loaded live from Supabase. Each administrator sets and updates their own strong password via Email OTP on <Link to="/admin/change-password">Change Password</Link> or <strong>Forgot / Set Password</strong> on sign-in.
              </p>
            </div>
            <div className="asec-head-actions">
              <button type="button" className="acl-btn" onClick={loadTeamAdmins} disabled={loadingTeam}>
                <i className={`fas ${loadingTeam ? 'fa-spinner fa-spin' : 'fa-sync-alt'}`}></i> Refresh
              </button>
              <button
                type="button"
                className="acl-btn acl-btn-primary"
                onClick={handleProvisionTeamAdmins}
                disabled={provisioningTeam}
              >
                <i className="fas fa-sync-alt"></i>{' '}
                {provisioningTeam ? 'Syncing...' : 'Sync & Unlock Accounts'}
              </button>
            </div>
          </div>

          {loadingTeam ? (
            <p className="asec-muted">Loading admin accounts...</p>
          ) : teamAdmins.length === 0 ? (
            <p className="asec-muted">No admin accounts returned.</p>
          ) : (
            <div className="asec-table-wrap">
              <table className="asec-table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Email Address</th>
                    <th>Role</th>
                    <th>Account Status</th>
                    <th>Security Alert</th>
                    <th>Password Policy</th>
                    <th>2FA</th>
                    <th>Last Login</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {teamAdmins.map((row) => {
                    const targetName = row.username;
                    const rowRole = row.role || 'super_admin';
                    const isSuperAdmin = (admin?.role || 'super_admin') === 'super_admin';
                    return (
                      <tr key={row.id || targetName}>
                        <td><strong>{targetName}</strong></td>
                        <td>
                          {editingEmailUser === targetName ? (
                            <form onSubmit={(e) => handleSaveTeamEmail(e, targetName)} style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                              <input
                                type="email"
                                value={editingEmailValue}
                                onChange={(e) => setEditingEmailValue(e.target.value)}
                                required
                                style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #cbd5e1', fontSize: 12.5, minWidth: 185 }}
                              />
                              <button type="submit" className="acl-btn acl-btn-primary" disabled={savingTeamEmail}>
                                {savingTeamEmail ? '...' : 'Save'}
                              </button>
                              <button type="button" className="acl-btn" onClick={() => setEditingEmailUser('')}>
                                Cancel
                              </button>
                            </form>
                          ) : (
                            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                              <code>{row.email || '—'}</code>
                              {isSuperAdmin && (
                                <button
                                  type="button"
                                  className="acl-btn"
                                  onClick={() => handleStartEditEmail(targetName, row.email)}
                                  style={{ padding: '2px 8px', fontSize: 12 }}
                                >
                                  Edit Email
                                </button>
                              )}
                            </div>
                          )}
                        </td>
                        <td>
                          {isSuperAdmin ? (
                            <select
                              aria-label={`Role for ${targetName}`}
                              value={rowRole}
                              disabled={updatingRoleUser === targetName}
                              onChange={(e) => handleRoleChange(targetName, e.target.value)}
                              style={{ padding: '4px 6px', borderRadius: 6, border: '1px solid #cbd5e1', fontSize: 12 }}
                            >
                              <option value="super_admin">super_admin</option>
                              <option value="admin">admin</option>
                              <option value="editor">editor</option>
                            </select>
                          ) : (
                            <code>{rowRole}</code>
                          )}
                        </td>
                        <td>
                          <span className={`asec-status ${row.is_active !== false ? 'is-ok' : 'is-fail'}`}>
                            {row.is_active !== false ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td>
                          <span className={`asec-status ${row.email ? 'is-ok' : 'is-warn'}`}>
                            {row.email ? 'Receiving Alerts' : 'No Email'}
                          </span>
                        </td>
                        <td>
                          {row.must_change_password
                            ? 'First-login change required (Email OTP)'
                            : 'Personal password (Email OTP)'}
                        </td>
                        <td>
                          {row.mfa_enabled && row.mfa_type === 'totp'
                            ? 'Enabled (Authenticator)'
                            : row.email
                              ? 'Email OTP (Login Required)'
                              : 'Off'}
                        </td>
                        <td>{formatTimestamp(row.last_login_at)}</td>
                        <td>
                          {isSuperAdmin && row.email ? (
                            <button
                              type="button"
                              className="acl-btn"
                              onClick={() => handleResetTeamDefault(targetName)}
                              disabled={resettingUser === targetName}
                            >
                              {resettingUser === targetName ? 'Sending OTP...' : 'Unlock & Send Reset OTP'}
                            </button>
                          ) : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* WAF Telemetry Table */}
        <section className="acl-panel asec-logs-panel" style={{ marginBottom: 24 }}>
          <div className="asec-card-head">
            <div>
              <h2>Application WAF Block Telemetry</h2>
              <p>Recent attack payloads blocked by application WAF (repeated offenders are auto-banned for 30 minutes).</p>
            </div>
            <button type="button" className="acl-btn" onClick={loadWafEvents} disabled={loadingWaf}>
              <i className={`fas ${loadingWaf ? 'fa-spinner fa-spin' : 'fa-sync-alt'}`}></i> Refresh
            </button>
          </div>
          {loadingWaf ? (
            <p className="asec-muted">Loading WAF telemetry...</p>
          ) : wafEvents.length === 0 ? (
            <p className="asec-muted">No WAF blocks recorded in current server memory.</p>
          ) : (
            <div className="asec-table-wrap">
              <table className="asec-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Rule</th>
                    <th>Action</th>
                    <th>IP Address</th>
                    <th>Method &amp; Path</th>
                  </tr>
                </thead>
                <tbody>
                  {wafEvents.map((ev) => (
                    <tr key={ev.id}>
                      <td>{formatTimestamp(ev.timestamp)}</td>
                      <td><code>{ev.ruleId}</code> ({ev.description})</td>
                      <td><span className="asec-status is-fail">{ev.action}</span></td>
                      <td><code>{ev.ipAddress}</code></td>
                      <td className="asec-ua" title={ev.path}><code>{ev.method} {ev.path}</code></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Audit Logs Table */}
        <section className="acl-panel asec-logs-panel">
          <div className="asec-card-head">
            <div>
              <h2>Recent Security Audit Log</h2>
              <p>Latest 50 authentication and security events.</p>
            </div>
            <div className="asec-head-actions">
              {logs.length > 0 && (
                <button type="button" className="acl-btn" onClick={handleExportAuditCsv}>
                  <i className="fas fa-download"></i> Export CSV
                </button>
              )}
              <button type="button" className="acl-btn" onClick={loadLogs} disabled={loadingLogs}>
                <i className={`fas ${loadingLogs ? 'fa-spinner fa-spin' : 'fa-sync-alt'}`}></i> Refresh
              </button>
            </div>
          </div>

          {loadingLogs ? (
            <p className="asec-muted">Loading audit logs...</p>
          ) : logs.length === 0 ? (
            <p className="asec-muted">No security events recorded yet.</p>
          ) : (
            <div className="asec-table-wrap">
              <table className="asec-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Event</th>
                    <th>Status</th>
                    <th>Username</th>
                    <th>IP Address</th>
                    <th>Device / Browser</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((entry) => (
                    <tr key={entry.id}>
                      <td>{formatTimestamp(entry.created_at)}</td>
                      <td>{EVENT_LABELS[entry.event_type] || entry.event_type}</td>
                      <td>
                        <span className={`asec-status ${entry.success ? 'is-ok' : 'is-fail'}`}>
                          {entry.success ? 'Success' : 'Blocked / Failed'}
                        </span>
                      </td>
                      <td>{entry.username || '—'}</td>
                      <td><code>{entry.ip_address || '—'}</code></td>
                      <td className="asec-ua" title={entry.user_agent || ''}>{entry.user_agent || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
