import { useState, useEffect } from "react";
import {
    ShieldCheck,
    Mail,
    Clock3,
    RefreshCw,
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    LockKeyhole
} from "lucide-react";

import "./VerifyOTP.css";

function VerifyOTP() {
    const [otp, setOtp] = useState("");
    const [timeLeft, setTimeLeft] = useState(60);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    useEffect(() => {
        if (timeLeft <= 0) {
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((previousTime) => previousTime - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const handleOTPChange = (event) => {
        const value = event.target.value
            .replace(/\D/g, "")
            .slice(0, 6);

        setOtp(value);
        setMessage("");
    };

    const handleVerify = (event) => {
        event.preventDefault();

        if (otp.length !== 6) {
            setMessage("Please enter the complete 6-digit verification code.");
            setMessageType("error");
            return;
        }

        setMessage("Your verification code has been submitted.");
        setMessageType("success");
    };

    const handleResend = () => {
        setOtp("");
        setTimeLeft(60);
        setMessage("A new verification code has been requested.");
        setMessageType("success");
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
    };

    return (
        <div className="otp-page">

            <header className="otp-header">
                <h1 className="otp-brand">APEX GEAR</h1>

                <div className="otp-terminal-status">
                    <span className="otp-status-dot"></span>
                    Internal Terminal Access • Workstation #04
                </div>
            </header>

            <main className="otp-card">

                <div className="otp-card-border"></div>

                <div className="otp-icon">
                    <LockKeyhole size={28} />
                </div>

                <h2>Verify Your Identity</h2>

                <p className="otp-description">
                    We have sent a 6-digit verification code to your
                    registered email address. Please enter the code
                    below to continue.
                </p>

                <div className="otp-destination">
                    <div className="otp-mail-icon">
                        <Mail size={19} />
                    </div>

                    <div className="otp-destination-text">
                        <span>Verification email sent to</span>
                        <strong>your registered email address</strong>
                    </div>
                </div>

                <form onSubmit={handleVerify}>

                    <label htmlFor="otp-code" className="otp-label">
                        One-Time Password (OTP)
                    </label>

                    <div className="otp-code-container">
                        <div className="otp-code-boxes">
                            {[0, 1, 2, 3, 4, 5].map((index) => (
                                <div
                                    key={index}
                                    className={`otp-code-box ${otp[index] ? "filled" : ""}`}
                                >
                                    {otp[index] || ""}
                                </div>
                            ))}
                        </div>

                        <input
                            type="text"
                            id="otp-code"
                            className="otp-hidden-input"
                            value={otp}
                            onChange={handleOTPChange}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={6}
                            aria-label="Enter 6-digit verification code"
                            required
                        />
                    </div>

                    <div className="otp-timer">
                        <span>
                            <Clock3 size={15} />
                            Code expires in
                        </span>

                        <strong className={timeLeft <= 10 ? "otp-expiring" : ""}>
                            {formatTime(timeLeft)}
                        </strong>
                    </div>

                    <button
                        type="button"
                        className="otp-resend-button"
                        onClick={handleResend}
                        disabled={timeLeft > 0}
                    >
                        <RefreshCw size={15} />
                        Resend Verification Code
                    </button>

                    {message && (
                        <div className={`otp-message ${messageType}`}>
                            {messageType === "success" && (
                                <CheckCircle2 size={16} />
                            )}

                            {messageType === "error" && (
                                <ShieldCheck size={16} />
                            )}

                            {message}
                        </div>
                    )}

                    <button type="submit" className="otp-verify-button">
                        Verify Code
                        <ArrowRight size={17} />
                    </button>

                    <a href="/" className="otp-back-link">
                        <ArrowLeft size={15} />
                        Back to Reset Password
                    </a>

                </form>
            </main>

            <footer className="otp-footer">
                <span>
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

export default VerifyOTP;
