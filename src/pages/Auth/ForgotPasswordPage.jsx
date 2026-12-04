import { useForgotPassword } from "../../hooks/useForgotPassword";
import InsertGmailStep from "../../components/common/Auth/InsertGmailStep";
import InsertOtpStep from "../../components/common/Auth/InsertGmailStep";
import InsertNewPasswordStep from "../../components/common/Auth/InsertOtpStep";

function ForgotPasswordPage() {
  const {
    step,
    email,
    setEmail,
    code,
    setCode,
    countdown,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    showPassword,
    toggleShowPassword,
    showConfirm,
    toggleShowConfirm,
    hasMinLength,
    hasNumber,
    hasMatch,
    isPasswordValid,
    handleGmailSubmit,
    handleOtpSubmit,
    handleNewPasswordSubmit,
    handleResend,
    goToGmailStep,
  } = useForgotPassword();

  return (
    <div className="min-h-screen w-full bg-[#f4f6fa] flex items-center justify-center p-4">
      <div className="relative w-full max-w-[520px] overflow-hidden rounded-3xl bg-white p-8 sm:p-10 shadow-[0_10px_40px_-10px_rgba(15,23,42,0.08)] border border-slate-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-100/50 blur-3xl"
        />

        <div className="relative">
          {step === "gmail" && (
            <InsertGmailStep
              email={email}
              onEmailChange={setEmail}
              onSubmit={handleGmailSubmit}
            />
          )}

          {step === "otp" && (
            <InsertOtpStep
              email={email}
              code={code}
              onCodeChange={setCode}
              countdown={countdown}
              onResend={handleResend}
              onChangeEmail={goToGmailStep}
              onSubmit={handleOtpSubmit}
            />
          )}

          {step === "newPassword" && (
            <InsertNewPasswordStep
              password={password}
              onPasswordChange={setPassword}
              confirmPassword={confirmPassword}
              onConfirmPasswordChange={setConfirmPassword}
              showPassword={showPassword}
              onToggleShowPassword={toggleShowPassword}
              showConfirm={showConfirm}
              onToggleShowConfirm={toggleShowConfirm}
              hasMinLength={hasMinLength}
              hasNumber={hasNumber}
              hasMatch={hasMatch}
              isValid={isPasswordValid}
              onSubmit={handleNewPasswordSubmit}
              onChangeGmailstep={goToGmailStep}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
