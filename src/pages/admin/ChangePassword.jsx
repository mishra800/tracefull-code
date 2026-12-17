import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import SEO from '../../components/SEO';
import './CreateNews.css';

function checkPasswordRules(pwd, username = '') {
    return {
        length: pwd.length >= 12,
        upper: /[A-Z]/.test(pwd),
        lower: /[a-z]/.test(pwd),
        digit: /\d/.test(pwd),
        special: /[^A-Za-z0-9]/.test(pwd),
        noUsername: !username || username.trim().length < 3 || !pwd.toLowerCase().includes(username.trim().toLowerCase()),
    };
}

export default function ChangePassword() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSending, setOtpSending] = useState(false);
    const [otpSentInfo, setOtpSentInfo] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { admin, refreshAdmin } = useAuth();

    const rules = checkPasswordRules(newPassword, admin?.username || '');
    const allRulesPassed = Object.values(rules).every(Boolean);

    const handleSendOtp = async () => {
        setError('');
        setMessage('');
        setOtpSending(true);
        try {
            const res = await authAPI.sendChangePasswordOtp();
            setOtpSentInfo(res.message || `Verification OTP sent to ${res.maskedEmail || 'your email'}.`);
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to send OTP to your registered email.');
        } finally {
            setOtpSending(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (!currentPassword || !newPassword || !confirmPassword || !otp.trim()) {
            setError('All fields including the 6-digit email OTP are required.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('New password and confirm password do not match.');
            return;
        }

        if (!allRulesPassed) {
            setError('Please meet all password strength requirements before saving.');
            return;
        }

        setSubmitting(true);
        try {
            await authAPI.changePassword({
                currentPassword,
                newPassword,
                otp: otp.trim(),
            });
            await refreshAdmin().catch(() => {});
            setMessage('Password updated and all other sessions revoked! Redirecting to dashboard...');
            setTimeout(() => {
                navigate('/admin/dashboard');
            }, 2000);
        } catch (err) {
            console.error('Error changing password:', err);
            setError(err.response?.data?.message || 'Failed to update password. Ensure your current password and email OTP are correct.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <SEO
                title="Change Password | Admin Dashboard | Trace Network"
                description="Change administrator password."
                keywords="change password, security, admin portal, trace network"
                robots="noindex, nofollow"
            />
            <div className="create-news-page">
                <header className="create-news-header">
                    <div className="header-content">
                        <div className="header-left">
                            <div className="page-icon" style={{ background: 'linear-gradient(135deg, #e53e3e 0%, #b83280 100%)', boxShadow: '0 8px 20px rgba(229, 62, 62, 0.3)' }}>
                                <i className="fas fa-key"></i>
                            </div>
                            <div className="page-title-section">
                                <h1 className="page-title">Change Password</h1>
                                <p className="page-subtitle">Update administrator account password</p>
                            </div>
                        </div>
                        <div className="header-actions" style={{ display: 'flex', gap: '10px' }}>
                            <Link to="/admin/security" className="btn btn-secondary" style={{ color: '#4c51bf', borderColor: '#4c51bf' }}>
                                <i className="fas fa-shield-alt"></i>
                                <span>2FA &amp; Security</span>
                            </Link>
                            <Link to="/admin/dashboard" className="btn btn-secondary" style={{ color: '#e53e3e', borderColor: '#e53e3e' }}>
                                <i className="fas fa-arrow-left"></i>
                                <span>Back to Dashboard</span>
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="create-news-main">
                    <div className="form-container">
                        <form onSubmit={handleSubmit} className="news-form">
                            <div className="form-header" style={{ background: 'linear-gradient(135deg, #e53e3e 0%, #b83280 100%)' }}>
                                <div className="form-icon">
                                    <i className="fas fa-shield-alt"></i>
                                </div>
                                <div>
                                    <h2>Password Settings</h2>
                                    <p>Changing your password automatically signs out all other devices</p>
                                </div>
                            </div>

                            <div className="form-body">
                                {admin?.mustChangePassword && (
                                    <div style={{
                                        background: '#fffaf0',
                                        color: '#9c4221',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        marginBottom: '20px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        border: '1px solid #fbd38d',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px'
                                    }}>
                                        <i className="fas fa-exclamation-triangle"></i>
                                        <span>First-login password rotation required: set a personal strong password via Email OTP to unlock the admin dashboard.</span>
                                    </div>
                                )}
                                {error && (
                                    <div style={{
                                        background: '#fff5f5',
                                        color: '#c53030',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        marginBottom: '20px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        border: '1px solid #fed7d7',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px'
                                    }}>
                                        <i className="fas fa-exclamation-circle"></i>
                                        <span>{error}</span>
                                    </div>
                                )}

                                {message && (
                                    <div style={{
                                        background: '#f0fff4',
                                        color: '#2f855a',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        marginBottom: '20px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        border: '1px solid #c6f6d5',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px'
                                    }}>
                                        <i className="fas fa-check-circle"></i>
                                        <span>{message}</span>
                                    </div>
                                )}

                                <div className="form-group">
                                    <label className="form-label" htmlFor="currentPassword">
                                        <i className="fas fa-lock"></i> Current Password *
                                    </label>
                                    <input
                                        type="password"
                                        id="currentPassword"
                                        className="form-input"
                                        placeholder="Enter current account password"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        autoComplete="current-password"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="newPassword">
                                        <i className="fas fa-key"></i> New Password *
                                    </label>
                                    <input
                                        type="password"
                                        id="newPassword"
                                        className="form-input"
                                        placeholder="At least 12 characters with mixed symbols"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        autoComplete="new-password"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="confirmPassword">
                                        <i className="fas fa-lock-open"></i> Confirm New Password *
                                    </label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        className="form-input"
                                        placeholder="Confirm your new password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        autoComplete="new-password"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="changePwdOtp">
                                        <i className="fas fa-envelope-open-text"></i> Email Verification OTP *
                                    </label>
                                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                                        <input
                                            type="text"
                                            id="changePwdOtp"
                                            className="form-input"
                                            style={{ flex: 1, minWidth: '180px' }}
                                            placeholder="Enter 6-digit OTP sent to email"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            inputMode="numeric"
                                            autoComplete="one-time-code"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={handleSendOtp}
                                            disabled={otpSending}
                                            style={{ whiteSpace: 'nowrap', color: '#2b6cb0', borderColor: '#2b6cb0' }}
                                        >
                                            <i className={`fas ${otpSending ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`}></i>
                                            <span>{otpSending ? 'Sending...' : 'Send OTP to Email'}</span>
                                        </button>
                                    </div>
                                    <p style={{ marginTop: '6px', fontSize: '12px', color: '#4a5568' }}>
                                        {otpSentInfo || `OTP will be sent to your registered email${admin?.email ? ` (${admin.email})` : ''}.`}
                                    </p>
                                </div>
                            </div>

                            <div className="form-footer">
                                <Link to="/admin/dashboard" className="btn btn-cancel">
                                    Cancel
                                </Link>
                                <button type="submit" className="btn btn-submit" style={{ background: 'linear-gradient(135deg, #e53e3e 0%, #b83280 100%)', boxShadow: '0 4px 15px rgba(229, 62, 62, 0.3)' }} disabled={submitting}>
                                    {submitting ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin"></i> Saving...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-save"></i> Change Password
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>

                        <aside className="info-card">
                            <div className="info-header">
                                <i className="fas fa-shield-alt" style={{ color: '#e53e3e' }}></i>
                                <h3>Password Policy</h3>
                            </div>
                            <ul className="info-list">
                                {[
                                    ['length', 'At least 12 characters long'],
                                    ['upper', 'At least one uppercase letter (A-Z)'],
                                    ['lower', 'At least one lowercase letter (a-z)'],
                                    ['digit', 'At least one number (0-9)'],
                                    ['special', 'At least one special character (!@#$...)'],
                                    ['noUsername', 'Does not contain your username'],
                                ].map(([key, label]) => {
                                    const ok = newPassword ? rules[key] : false;
                                    return (
                                        <li key={key}>
                                            <i
                                                className={`fas ${ok ? 'fa-check-circle' : 'fa-circle'}`}
                                                style={{ color: ok ? '#2f855a' : '#a0aec0' }}
                                            ></i>
                                            <span style={{ color: ok ? '#22543d' : undefined }}>{label}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </aside>
                    </div>
                </main>
            </div>
        </>
    );
}
