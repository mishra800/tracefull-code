import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import SEO from '../../components/SEO';
import './AdminLogin.css';

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isWarmingUp, setIsWarmingUp] = useState(false);
    const [lockSeconds, setLockSeconds] = useState(0);

    // Optional Cloudflare Turnstile CAPTCHA
    const [turnstileToken, setTurnstileToken] = useState('');
    const turnstileRef = useRef(null);
    const turnstileWidgetId = useRef(null);

    // Multi-Factor Authentication (Step 2)
    const [mfaChallenge, setMfaChallenge] = useState(null);
    const [mfaCode, setMfaCode] = useState('');
    const [useRecoveryCode, setUseRecoveryCode] = useState(false);
    const [resendingOtp, setResendingOtp] = useState(false);

    // Forgot / First-Time Set Password via Email OTP
    const [authView, setAuthView] = useState('login'); // 'login' | 'forgot' | 'reset'
    const [resetIdentifier, setResetIdentifier] = useState('');
    const [resetOtp, setResetOtp] = useState('');
    const [resetNewPassword, setResetNewPassword] = useState('');
    const [resetConfirmPassword, setResetConfirmPassword] = useState('');
    const [showResetPassword, setShowResetPassword] = useState(false);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const timedOut = searchParams.get('reason') === 'timeout';
    const { login, verifyMfa, isAuthenticated } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/admin/dashboard');
        }
    }, [isAuthenticated, navigate]);

    useEffect(() => {
        const wakeUpBackend = async () => {
            setIsWarmingUp(true);
            try {
                await authAPI.ping();
            } catch (err) {
                console.log('Pre-warm ping finished/failed:', err);
            } finally {
                setIsWarmingUp(false);
            }
        };
        wakeUpBackend();
    }, []);

    // Countdown timer when rate-limited or locked out
    useEffect(() => {
        if (lockSeconds <= 0) return;
        const timer = setInterval(() => {
            setLockSeconds((prev) => (prev > 1 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [lockSeconds]);

    const resetTurnstile = useCallback(() => {
        setTurnstileToken('');
        if (window.turnstile && turnstileWidgetId.current !== null) {
            try {
                window.turnstile.reset(turnstileWidgetId.current);
            } catch {
                // Ignore widget reset errors
            }
        }
    }, []);

    useEffect(() => {
        if (!TURNSTILE_SITE_KEY || mfaChallenge) return;

        const renderWidget = () => {
            if (!window.turnstile || !turnstileRef.current || turnstileWidgetId.current !== null) return;
            turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
                sitekey: TURNSTILE_SITE_KEY,
                theme: 'light',
                callback: (token) => setTurnstileToken(token),
                'expired-callback': () => setTurnstileToken(''),
                'error-callback': () => setTurnstileToken(''),
            });
        };

        if (window.turnstile) {
            renderWidget();
            return;
        }

        const existingScript = document.querySelector('script[data-turnstile-script="true"]');
        if (existingScript) {
            existingScript.addEventListener('load', renderWidget);
            return () => existingScript.removeEventListener('load', renderWidget);
        }

        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.dataset.turnstileScript = 'true';
        script.addEventListener('load', renderWidget);
        document.head.appendChild(script);

        return () => {
            script.removeEventListener('load', renderWidget);
        };
    }, [mfaChallenge]);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (lockSeconds > 0) return;
        setError('');
        setInfo('');

        if (TURNSTILE_SITE_KEY && !turnstileToken) {
            setError('Please complete the security check before signing in.');
            return;
        }

        setLoading(true);
        try {
            const result = await login({ username, password, turnstileToken });
            if (result.success) {
                navigate('/admin/dashboard');
            } else if (result.mfaRequired) {
                setMfaChallenge({
                    mfaToken: result.mfaToken,
                    mfaType: result.mfaType,
                    maskedEmail: result.maskedEmail,
                });
                setMfaCode('');
                setUseRecoveryCode(false);
                setPassword('');
                turnstileWidgetId.current = null;
            } else {
                setError(result.error || 'Login failed. Please check your credentials.');
                if (result.retryAfterSeconds) {
                    setLockSeconds(result.retryAfterSeconds);
                }
                resetTurnstile();
            }
        } catch {
            setError('Server error. Please try again later.');
            resetTurnstile();
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyMfa = async (e) => {
        e.preventDefault();
        if (!mfaChallenge || lockSeconds > 0) return;
        setError('');
        setInfo('');
        setLoading(true);

        try {
            const result = await verifyMfa({
                mfaToken: mfaChallenge.mfaToken,
                code: mfaCode,
                useRecoveryCode,
            });
            if (result.success) {
                navigate('/admin/dashboard');
            } else {
                setError(result.error || 'Invalid verification code.');
                if (result.retryAfterSeconds) {
                    setLockSeconds(result.retryAfterSeconds);
                }
            }
        } catch {
            setError('Verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async () => {
        if (!mfaChallenge?.mfaToken || resendingOtp) return;
        setResendingOtp(true);
        setError('');
        setInfo('');
        try {
            const res = await authAPI.resendEmailOtp(mfaChallenge.mfaToken);
            setInfo(`A new verification code was sent to ${res.maskedEmail || 'your email'}.`);
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to resend verification code.');
        } finally {
            setResendingOtp(false);
        }
    };

    const cancelMfa = () => {
        setMfaChallenge(null);
        setMfaCode('');
        setUseRecoveryCode(false);
        setError('');
        setInfo('');
    };

    const openForgotPassword = () => {
        setAuthView('forgot');
        setResetIdentifier(username || '');
        setResetOtp('');
        setResetNewPassword('');
        setResetConfirmPassword('');
        setError('');
        setInfo('');
    };

    const backToLogin = () => {
        setAuthView('login');
        setError('');
        setInfo('');
    };

    const handleSendResetOtp = async (e) => {
        e.preventDefault();
        if (lockSeconds > 0 || loading) return;
        setError('');
        setInfo('');

        const cleanId = resetIdentifier.trim();
        if (!cleanId) {
            setError('Please enter your username or registered email address.');
            return;
        }
        if (TURNSTILE_SITE_KEY && !turnstileToken) {
            setError('Please complete the security check before requesting an OTP.');
            return;
        }

        setLoading(true);
        try {
            const res = await authAPI.forgotPassword({
                identifier: cleanId,
                turnstileToken,
            });
            setInfo(res.message || 'If an active account matches, a 6-digit OTP has been sent to its registered email.');
            setAuthView('reset');
            resetTurnstile();
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to send verification code. Please try again.');
            resetTurnstile();
        } finally {
            setLoading(false);
        }
    };

    const handleResetPasswordSubmit = async (e) => {
        e.preventDefault();
        if (lockSeconds > 0 || loading) return;
        setError('');
        setInfo('');

        if (!resetOtp.trim() || !resetNewPassword || !resetConfirmPassword) {
            setError('Please enter the 6-digit OTP and your new password.');
            return;
        }
        if (resetNewPassword !== resetConfirmPassword) {
            setError('New password and confirmation do not match.');
            return;
        }

        setLoading(true);
        try {
            const res = await authAPI.resetPassword({
                identifier: resetIdentifier.trim(),
                otp: resetOtp.trim(),
                newPassword: resetNewPassword,
            });
            setUsername(resetIdentifier.trim());
            setPassword('');
            setResetOtp('');
            setResetNewPassword('');
            setResetConfirmPassword('');
            setAuthView('login');
            setInfo(res.message || 'Password updated successfully. Please sign in with your new password.');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid or expired OTP. Please check and try again.');
            if (err.response?.data?.retryAfterSeconds) {
                setLockSeconds(err.response.data.retryAfterSeconds);
            }
        } finally {
            setLoading(false);
        }
    };

    const formatLockTime = (secs) => {
        const hrs = Math.floor(secs / 3600);
        const mins = Math.floor((secs % 3600) / 60);
        const rem = secs % 60;
        if (hrs > 0) return `${hrs}h ${mins}m ${rem}s`;
        return mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
    };

    return (
        <div className="admin-login-page">
            <SEO
                title="Admin Login | Trace Network & Engineering"
                description="Secure admin login portal for Trace Network & Engineering website administration."
                keywords="admin login, secure login, website administration, trace network admin"
                robots="noindex, nofollow"
            />
            <div className="login-background">
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>
                <div className="floating-shape shape-4"></div>
            </div>

            <div className="login-wrapper">
                <div className="login-card">
                    <div className="login-header">
                        <div className="logo-container">
                            <Link to="/" title="Go to website home">
                                <img loading="lazy" src="/assets/images/logoo.png" alt="Trace Network" />
                            </Link>
                        </div>
                        <h1 className="login-title">
                            {mfaChallenge
                                ? 'Two-Factor Verification'
                                : authView === 'forgot'
                                    ? 'Forgot / Set Password'
                                    : authView === 'reset'
                                        ? 'Verify Email OTP'
                                        : 'Welcome Back'}
                        </h1>
                        <p className="login-subtitle">
                            {mfaChallenge
                                ? useRecoveryCode
                                    ? 'Enter one of your backup recovery codes'
                                    : mfaChallenge.mfaType === 'email'
                                        ? `Enter the 6-digit code sent to ${mfaChallenge.maskedEmail || 'your email'}`
                                        : 'Enter the 6-digit code from your authenticator app'
                                : authView === 'forgot'
                                    ? 'Enter your username or registered email to receive a 6-digit OTP'
                                    : authView === 'reset'
                                        ? 'Enter the 6-digit OTP sent to your email and set your new password'
                                        : 'Sign in to access your dashboard'}
                        </p>
                    </div>

                    {!mfaChallenge && authView === 'login' ? (
                        <form onSubmit={handleLogin} className="login-form">
                            <div className="form-group">
                                <label htmlFor="username" className="form-label">
                                    <i className="fas fa-user"></i>
                                    Username or Email
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        id="username"
                                        className="form-input"
                                        placeholder="Enter username or registered email"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                        disabled={loading || lockSeconds > 0}
                                        autoComplete="username"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="password" className="form-label">
                                    <i className="fas fa-lock"></i>
                                    Password
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        className="form-input"
                                        placeholder="••••••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        disabled={loading || lockSeconds > 0}
                                        autoComplete="current-password"
                                    />
                                    <button
                                        type="button"
                                        className="toggle-password"
                                        onClick={() => setShowPassword(!showPassword)}
                                        disabled={loading}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                    </button>
                                </div>
                            </div>

                            {TURNSTILE_SITE_KEY && (
                                <div className="turnstile-wrap">
                                    <div ref={turnstileRef}></div>
                                </div>
                            )}

                            {timedOut && !error && (
                                <div className="info-message" role="status">
                                    <i className="fas fa-clock"></i>
                                    <span>You were automatically signed out after 5 minutes of inactivity.</span>
                                </div>
                            )}

                            {info && (
                                <div className="info-message" role="status">
                                    <i className="fas fa-check-circle"></i>
                                    <span>{info}</span>
                                </div>
                            )}

                            {error && (
                                <div className="error-message" role="alert">
                                    <i className="fas fa-exclamation-circle"></i>
                                    <span>
                                        {error}
                                        {lockSeconds > 0 ? ` (${formatLockTime(lockSeconds)})` : ''}
                                    </span>
                                </div>
                            )}

                            {isWarmingUp && (
                                <div className="info-message">
                                    <i className="fas fa-circle-notch fa-spin"></i>
                                    <span>Connecting to server... Warming up backend (takes up to 1 minute).</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading || lockSeconds > 0}
                            >
                                {loading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i>
                                        <span>Signing in...</span>
                                    </>
                                ) : lockSeconds > 0 ? (
                                    <>
                                        <i className="fas fa-clock"></i>
                                        <span>Locked ({formatLockTime(lockSeconds)})</span>
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-sign-in-alt"></i>
                                        <span>Sign In</span>
                                    </>
                                )}
                            </button>

                            <div className="mfa-secondary-actions">
                                <button
                                    type="button"
                                    className="mfa-text-btn"
                                    onClick={openForgotPassword}
                                >
                                    <i className="fas fa-key"></i>
                                    Forgot Password / Set Your Own Password
                                </button>
                            </div>
                        </form>
                    ) : !mfaChallenge && authView === 'forgot' ? (
                        <form onSubmit={handleSendResetOtp} className="login-form">
                            <div className="form-group">
                                <label htmlFor="resetIdentifier" className="form-label">
                                    <i className="fas fa-envelope"></i>
                                    Username or Registered Email
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        id="resetIdentifier"
                                        className="form-input"
                                        placeholder="Enter username or registered email"
                                        value={resetIdentifier}
                                        onChange={(e) => setResetIdentifier(e.target.value)}
                                        required
                                        disabled={loading || lockSeconds > 0}
                                        autoFocus
                                    />
                                </div>
                            </div>

                            {TURNSTILE_SITE_KEY && (
                                <div className="turnstile-wrap">
                                    <div ref={turnstileRef}></div>
                                </div>
                            )}

                            {error && (
                                <div className="error-message" role="alert">
                                    <i className="fas fa-exclamation-circle"></i>
                                    <span>{error}</span>
                                </div>
                            )}

                            <button type="submit" className="login-button" disabled={loading || lockSeconds > 0}>
                                {loading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i>
                                        <span>Sending OTP...</span>
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-paper-plane"></i>
                                        <span>Send OTP to Email</span>
                                    </>
                                )}
                            </button>

                            <div className="mfa-secondary-actions">
                                <button type="button" className="mfa-text-btn" onClick={backToLogin}>
                                    <i className="fas fa-arrow-left"></i>
                                    Back to Sign In
                                </button>
                            </div>
                        </form>
                    ) : !mfaChallenge && authView === 'reset' ? (
                        <form onSubmit={handleResetPasswordSubmit} className="login-form">
                            <div className="form-group">
                                <label htmlFor="resetOtp" className="form-label">
                                    <i className="fas fa-shield-alt"></i>
                                    6-Digit Email OTP
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        id="resetOtp"
                                        className="form-input mfa-code-input"
                                        placeholder="000000"
                                        value={resetOtp}
                                        onChange={(e) => setResetOtp(e.target.value)}
                                        inputMode="numeric"
                                        autoComplete="one-time-code"
                                        required
                                        disabled={loading || lockSeconds > 0}
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="resetNewPassword" className="form-label">
                                    <i className="fas fa-key"></i>
                                    New Password (min 12 chars, A-Z, a-z, 0-9, symbol)
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type={showResetPassword ? 'text' : 'password'}
                                        id="resetNewPassword"
                                        className="form-input"
                                        placeholder="Create a strong password"
                                        value={resetNewPassword}
                                        onChange={(e) => setResetNewPassword(e.target.value)}
                                        autoComplete="new-password"
                                        required
                                        disabled={loading || lockSeconds > 0}
                                    />
                                    <button
                                        type="button"
                                        className="toggle-password"
                                        onClick={() => setShowResetPassword(!showResetPassword)}
                                        aria-label={showResetPassword ? 'Hide password' : 'Show password'}
                                    >
                                        <i className={`fas ${showResetPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="resetConfirmPassword" className="form-label">
                                    <i className="fas fa-lock"></i>
                                    Confirm New Password
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type={showResetPassword ? 'text' : 'password'}
                                        id="resetConfirmPassword"
                                        className="form-input"
                                        placeholder="Re-enter your new password"
                                        value={resetConfirmPassword}
                                        onChange={(e) => setResetConfirmPassword(e.target.value)}
                                        autoComplete="new-password"
                                        required
                                        disabled={loading || lockSeconds > 0}
                                    />
                                </div>
                            </div>

                            {info && (
                                <div className="info-message" role="status">
                                    <i className="fas fa-check-circle"></i>
                                    <span>{info}</span>
                                </div>
                            )}

                            {error && (
                                <div className="error-message" role="alert">
                                    <i className="fas fa-exclamation-circle"></i>
                                    <span>
                                        {error}
                                        {lockSeconds > 0 ? ` (${formatLockTime(lockSeconds)})` : ''}
                                    </span>
                                </div>
                            )}

                            <button type="submit" className="login-button" disabled={loading || lockSeconds > 0}>
                                {loading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i>
                                        <span>Saving Password...</span>
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-check-circle"></i>
                                        <span>Verify OTP &amp; Set Password</span>
                                    </>
                                )}
                            </button>

                            <div className="mfa-secondary-actions">
                                <button
                                    type="button"
                                    className="mfa-text-btn"
                                    onClick={() => { setAuthView('forgot'); setError(''); }}
                                >
                                    <i className="fas fa-redo"></i>
                                    Resend OTP
                                </button>
                                <button type="button" className="mfa-text-btn" onClick={backToLogin}>
                                    <i className="fas fa-arrow-left"></i>
                                    Back to Sign In
                                </button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyMfa} className="login-form">
                            <div className="form-group">
                                <label htmlFor="mfaCode" className="form-label">
                                    <i className={`fas ${useRecoveryCode ? 'fa-life-ring' : 'fa-shield-alt'}`}></i>
                                    {useRecoveryCode ? 'Backup Recovery Code' : '6-Digit Verification Code'}
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        id="mfaCode"
                                        className="form-input mfa-code-input"
                                        placeholder={useRecoveryCode ? 'XXXX-XXXX' : '000000'}
                                        value={mfaCode}
                                        onChange={(e) => setMfaCode(e.target.value)}
                                        inputMode={useRecoveryCode ? 'text' : 'numeric'}
                                        autoComplete="one-time-code"
                                        autoFocus
                                        required
                                        disabled={loading || lockSeconds > 0}
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="error-message" role="alert">
                                    <i className="fas fa-exclamation-circle"></i>
                                    <span>
                                        {error}
                                        {lockSeconds > 0 ? ` (${formatLockTime(lockSeconds)})` : ''}
                                    </span>
                                </div>
                            )}

                            {info && (
                                <div className="info-message" role="status">
                                    <i className="fas fa-check-circle"></i>
                                    <span>{info}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading || lockSeconds > 0}
                            >
                                {loading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i>
                                        <span>Verifying...</span>
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-check-circle"></i>
                                        <span>Verify &amp; Sign In</span>
                                    </>
                                )}
                            </button>

                            <div className="mfa-secondary-actions">
                                {mfaChallenge.mfaType === 'email' && !useRecoveryCode && (
                                    <button
                                        type="button"
                                        className="mfa-text-btn"
                                        onClick={handleResendOtp}
                                        disabled={resendingOtp}
                                    >
                                        <i className="fas fa-paper-plane"></i>
                                        {resendingOtp ? 'Sending...' : 'Resend email code'}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    className="mfa-text-btn"
                                    onClick={() => {
                                        setUseRecoveryCode((prev) => !prev);
                                        setMfaCode('');
                                        setError('');
                                    }}
                                >
                                    <i className="fas fa-key"></i>
                                    {useRecoveryCode ? 'Use 6-digit code instead' : 'Use backup recovery code'}
                                </button>
                                <button type="button" className="mfa-text-btn" onClick={cancelMfa}>
                                    <i className="fas fa-arrow-left"></i>
                                    Back to password login
                                </button>
                            </div>
                        </form>
                    )}

                    <div className="login-footer">
                        <Link to="/" className="back-link">
                            <i className="fas fa-arrow-left"></i>
                            <span>Back to Website</span>
                        </Link>
                    </div>
                </div>

                <div className="info-card">
                    <div className="info-icon">
                        <i className="fas fa-shield-alt"></i>
                    </div>
                    <h3>Hardened Admin Access</h3>
                    <p>Protected with HttpOnly encrypted sessions, brute-force lockout, optional 2FA, and audit monitoring.</p>
                    <div className="features-list">
                        <div className="feature-item">
                            <i className="fas fa-check-circle"></i>
                            <span>HttpOnly Cookie Sessions &amp; CSRF Protection</span>
                        </div>
                        <div className="feature-item">
                            <i className="fas fa-check-circle"></i>
                            <span>Brute-Force Rate Limiting &amp; Lockout</span>
                        </div>
                        <div className="feature-item">
                            <i className="fas fa-check-circle"></i>
                            <span>TOTP / Email 2FA &amp; Security Audit Log</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
