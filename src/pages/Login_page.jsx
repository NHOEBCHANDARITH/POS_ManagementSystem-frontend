import { useState } from "react";

import {
    ShieldCheck,
    Radio,
    UserRound,
    KeyRound,
    Eye,
    EyeOff,
    LogIn,
    UserPlus,
    BriefcaseBusiness,
    
} from "lucide-react";

function LoginPage() {

    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    // Handle login form submission
    function handleLogin(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const staffID = formData.get("staffID");
        const password = formData.get("password");

        if (!staffID && !password) {
            setErrorMessage("Please enter your Staff ID and password.");
        }
        else if (!staffID) {
            setErrorMessage("Please enter your Staff ID.");
        }
        else if (!password) {
            setErrorMessage("Please enter your password.");
        }
        else {
            setErrorMessage(
                "Unable to sign in. Authentication is not connected yet."
            );
        }
    }

    return (
        <div className="login-page">
            <header className="page-header">
                <h1>APEX GEAR</h1>

                <div className="workstation-status">
                    <span className="status-dot"></span>
                    Internal Terminal Access • Workstation #04
                </div>
            </header>

            <main className="login-card">
                <div className="card-top-border"></div>

                <div className="terminal-info">
                    <span className="terminal-badge">
                        <span className="status-dot"></span>
                        Terminal #04 • Downtown Store
                    </span>

                    <span className="encrypted-status">
                        <ShieldCheck size={15} />
                        Encrypted Line
                    </span>
                </div>

                <div className="login-heading">
                    <h2>Staff Sign In</h2>
                    <p>
                        Enter your credentials or scan your staff badge RFID to access the register.
                    </p>
                </div>

                <div className="rfid-section">
                    <div className="rfid-icon">
                        <Radio size={21} />
                    </div>

                    <div className="rfid-text">
                        <h3>Tap Staff Card / Scanner</h3>
                        <p>RFID receiver active & ready</p>
                    </div>

                    <span className="keyboard-key">F1</span>
                </div>

                <div className="form-divider">
                    <span></span>
                    OR SIGN IN MANUALLY
                    <span></span>
                </div>

                <form className="login-form" onSubmit={handleLogin}>
                    <div className="form-group">

                        <div className="label-row">
                            <label htmlFor="staffID">
                                Staff ID / Username
                            </label>
                            <span>e.g. EMP-1050</span>
                        </div>

                        <div className="input-wrapper">
                            <span className="input-icon">
                                <UserRound size={17} />
                            </span>
                            <input id="staffID" name="staffID" type="text" placeholder="Enter your staff ID"/>
                        </div>
                    </div>

                    <div className="form-group">
                        <div className="label-row">
                            <label htmlFor="password">
                                Security PIN / Password
                            </label>
                            <span className="forgot-link">
                                Forgot Password / PIN?
                            </span>
                        </div>

                        <div className="input-wrapper">
                            <span className="input-icon">
                                <KeyRound size={17} />
                            </span>
                            <input id="password" name="password" type={showPassword ? "text" : "password"} placeholder="Enter your password"/>

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                            >
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>
                    </div>

                    {errorMessage && (
                        <div className="error-message" role="alert">
                            <AlertCircle size={17} />
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    <div className="remember-session">
                        <input type="checkbox" id="remember"/>
                        <label htmlFor="remember">
                            Remember Terminal Session
                        </label>
                    </div>

                    <button type="submit" className="login-button">
                        <LogIn size={17} />
                        <span>Sign In to Terminal</span>
                    </button>
                </form>

                <div className="card-footer">
                    <div className="register-link">
                        <UserPlus size={14} />
                        <span>
                            Register New Staff Member (Supervisor Approval)
                        </span>
                    </div>

                    <div className="system-information">
                        <span>
                            <i className="status-dot"></i>
                            Secure POS Terminal v2.4.1
                        </span>

                        <span>
                            <BriefcaseBusiness size={13} />
                            Cash Drawer 1 Connected
                        </span>
                    </div>
                </div>
            </main>

            <div className="keyboard-shortcuts">
                <span><kbd>ESC</kbd> Cancel</span>
                <span><kbd>F2</kbd> Quick Diagnostic</span>
                <span><kbd>F10</kbd> Switch POS Store</span>
            </div>

            <footer className="page-footer">
                <div className="security-footer">
                    <ShieldCheck size={15} />
                    256-Bit Hardware Encrypted Terminal
                </div>

                <div className="version-footer">
                    Apex Gear POS Suite v4.8.2-prod
                    • Central Store ID #04
                </div>
            </footer>

        </div>
    );
}

export default LoginPage;
