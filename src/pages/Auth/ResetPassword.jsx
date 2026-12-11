
import { useState } from "react";
import {
    Eye,
    EyeOff,
    KeyRound,
    LockKeyhole,
    Grid3X3,
    ShieldCheck,
    UserRound,
    Wifi,
    Clock3,
    CheckCircle2,
    ArrowRight,
    ArrowLeft,
    Fingerprint
} from "lucide-react";

import "../ResetPassword.css";

function ResetPassword() {
    const [otp, setOtp] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [pin, setPin] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [logoutOtherTerminals, setLogoutOtherTerminals] = useState(true);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const hasMinimumLength = password.length >= 8;
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    const handleSubmit = (event) => {
        event.preventDefault();

        setMessage("");
        setMessageType("");

        if (!/^\d{6}$/.test(otp)) {
            setMessage("Please enter a valid 6-digit verification code.");
            setMessageType("error");
            return;
        }

        if (!hasMinimumLength || !hasNumber || !hasSymbol) {
            setMessage("Please create a password that meets all requirements.");
            setMessageType("error");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("Your passwords do not match.");
            setMessageType("error");
            return;
        }

        if (!/^\d{4}$/.test(pin)) {
            setMessage("Please enter a valid 4-digit terminal PIN.");
            setMessageType("error");
            return;
        }

        setMessage("Your password information has been validated successfully.");
        setMessageType("success");
    };

    return (
        <div className="reset-page">

            <header className="page-header">
                <h1 className="brand-name">APEX GEAR</h1>

                <div className="terminal-status">
                    <span className="status-dot"></span>
                    Internal Terminal Access • Workstation #04
                </div>
            </header>

            <main className="reset-card">

                <div className="card-top-border"></div>

                <div className="card-heading">
                    <div>
                        <h2>Reset Password</h2>

                        <p>
                            Create a new secure password and 4-digit
                            quick register PIN for cashier authentication
                            on Workstation #04.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="section-heading">
                        <label htmlFor="otp">One-Time Security Token</label>

                        <span className="verified-status">
                            <CheckCircle2 size={13} />
                            Verified via SMS
                        </span>
                    </div>

                    <div className="input-wrapper">
                        <KeyRound className="input-icon" size={17} />

                        <input
                            type="text"
                            id="otp"
                            placeholder="Enter 6-digit code"
                            value={otp}
                            onChange={(event) => {
                                const value = event.target.value
                                    .replace(/\D/g, "")
                                    .slice(0, 6);

                                setOtp(value);
                            }}
                            inputMode="numeric"
                            maxLength="6"
                            required
                        />

                        <span className="expiry-badge">
                            <Clock3 size={12} />
                            EXPIRES 08:44
                        </span>
                    </div>

                    <div className="form-section">
                        <label htmlFor="password">
                            New Secure Password
                        </label>

                        <div className="input-wrapper">
                            <LockKeyhole className="input-icon" size={17} />

                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                placeholder="Minimum 8 characters"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="visibility-button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>

                        <div className="password-requirements">
                            <div className={`requirement-line ${hasMinimumLength ? "valid" : ""}`}></div>
                            <div className={`requirement-line ${hasNumber ? "valid" : ""}`}></div>
                            <div className={`requirement-line ${hasSymbol ? "valid" : ""}`}></div>
                        </div>

                        <div className="requirement-text">
                            <span className={hasMinimumLength ? "valid" : ""}>
                                {hasMinimumLength ? "✓" : "○"} 8+ Chars
                            </span>

                            <span className={hasNumber ? "valid" : ""}>
                                {hasNumber ? "✓" : "○"} 1+ Number
                            </span>

                            <span className={hasSymbol ? "valid" : ""}>
                                {hasSymbol ? "✓" : "○"} 1+ Symbol
                            </span>
                        </div>
                    </div>

                    <div className="form-section">
                        <label htmlFor="confirm-password">
                            Confirm New Password
                        </label>

                        <div className="input-wrapper">
                            <LockKeyhole className="input-icon" size={17} />

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                id="confirm-password"
                                placeholder="Re-enter password"
                                value={confirmPassword}
                                onChange={(event) => setConfirmPassword(event.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="visibility-button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                            >
                                {showConfirmPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="form-section">
                        <div className="section-heading">
                            <label htmlFor="pin">Terminal Quick-PIN</label>

                            <span className="pin-hint">
                                <Fingerprint size={13} />
                                Touchpad Switching
                            </span>
                        </div>

                        <div className="pin-wrapper">
                            <Grid3X3 className="input-icon" size={17} />

                            <input
                                type="password"
                                id="pin"
                                placeholder="Enter 4-digit PIN"
                                value={pin}
                                onChange={(event) => {
                                    const value = event.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 4);

                                    setPin(value);
                                }}
                                inputMode="numeric"
                                maxLength="4"
                                required
                            />
                        </div>
                    </div>

                    <div className="security-option">
                        <input
                            type="checkbox"
                            id="logout-terminals"
                            checked={logoutOtherTerminals}
                            onChange={(event) => setLogoutOtherTerminals(event.target.checked)}
                        />

                        <label htmlFor="logout-terminals">
                            <strong>
                                Log out of all other active register terminals immediately
                            </strong>

                            <span>
                                Forces immediate sign-off across Terminal #01, #02,
                                and Mobile POS Cart.
                            </span>
                        </label>
                    </div>

                    {message && (
                        <div className={`form-message ${messageType}`}>
                            {message}
                        </div>
                    )}

                    <button type="submit" className="update-button">
                        Update Password &amp; Access POS
                        <ArrowRight size={17} />
                    </button>

                    <a href="/" className="cancel-link">
                        <ArrowLeft size={14} />
                        Cancel and return to login
                    </a>

                </form>
            </main>

            <footer className="page-footer">
                <span className="security-footer">
                    <ShieldCheck size={13} />
                    256-Bit Hardware Encrypted Terminal
                </span>

                <span>
                    Apex Gear POS Suite v4.8.2-prod • Central Store ID #04
                </span>
            </footer>

        </div>
    );
}

export default ResetPassword;
