import {
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import Input from "../common/Input";
import Button from "../common/Button";
import useLogin from "../../hooks/useLogin";
import logo from "../../assets/images/logo-optimized.png";

export default function LoginForm({ onSuccess }) {
  const login = useLogin(onSuccess);
  return (
    <section
      className="
    flex min-h-dvh w-full min-w-0
    flex-col items-center
    bg-[#edf3fc]
    px-4 py-4
    sm:px-8 sm:py-6
    lg:h-full lg:min-h-0
    lg:overflow-y-auto
    lg:px-6 lg:py-4
    xl:px-10
  "
    >
      <div
        className="
    my-auto w-full max-w-[460px] shrink-0
    rounded-[24px] bg-white
    px-6 py-6
    shadow-[0_12px_45px_rgba(30,64,175,0.10)]
    sm:max-w-[500px] sm:px-10 sm:py-8
    lg:max-w-[680px] lg:px-8 lg:py-6
    xl:px-10
  "
      >
        {/* Header */}
        {/* <header className="mb-6 text-center">
          <div className="mx-auto mb-3 flex size-[64px] items-center justify-center rounded-[16px] bg-[#2563EB] text-white shadow-md shadow-blue-200">
            <UserRound
              size={30}
              fill="currentColor"
              strokeWidth={1.0}
              aria-hidden="true"
            />
          </div>

          <h2 className="text-[clamp(28px,2.8vw,40px)] font-bold leading-tight tracking-tight text-[#081a42]">
            Staff Login
          </h2>

          <p className="mt-2 text-[17px] leading-normal text-slate-600">
            Enter your credentials to access the system.
          </p>
        </header> */}
        <header className="mb-5 text-center sm:mb-6">
          {/* Logo - Mobile & Tablet */}
          <img
            src={logo}
            alt="POS Accessories logo"
            className="
      mx-auto mb-4
      w-[190px] max-w-full
      object-contain
      sm:w-[230px]
      lg:hidden
    "
          />

          {/* User Icon - Desktop Only */}
          <div
            className="
      mx-auto mb-3 hidden size-[64px]
      items-center justify-center
      rounded-[16px]
      bg-[#2563EB]
      text-white shadow-md shadow-blue-200
      lg:flex
    "
          >
            <UserRound
              size={30}
              fill="currentColor"
              strokeWidth={1}
              aria-hidden="true"
            />
          </div>

          {/* Title */}
          <h2
            className="
      text-[26px] font-bold
      leading-tight tracking-tight
      text-[#081a42]
      sm:text-[32px]
      xl:text-[40px]
    "
          >
            Staff Login
          </h2>

          {/* Description */}
          <p
            className="
      mt-2 text-sm leading-relaxed
      text-slate-500
      sm:text-base
      xl:text-[17px]
    "
          >
            Enter your credentials to access the system.
          </p>
        </header>

        {/* Login Form */}
        <form
          onSubmit={login.handleSubmit}
          noValidate
          className="space-y-4 xl:space-y-5"
        >
          {/* Username / Staff ID */}
          <Input
            id="identifier"
            name="identifier"
            label="Username / Staff ID"
            placeholder="Enter username or staff ID"
            autoComplete="username"
            type="text"
            value={login.identifier}
            onChange={(e) => login.setIdentifier(e.target.value)}
            icon={<UserRound size={23} />}
            error={login.errors.identifier}
            disabled={login.isLoading}
            required
          />

          {/* Password / PIN */}
          <Input
            id="password"
            name="password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            type={login.showPassword ? "text" : "password"}
            value={login.password}
            onChange={(e) => login.setPassword(e.target.value)}
            icon={<LockKeyhole size={22} />}
            error={login.errors.password}
            disabled={login.isLoading}
            required
            rightElement={
              <button
                type="button"
                onClick={() => login.setShowPassword((old) => !old)}
                aria-label={
                  login.showPassword ? "Hide password" : "Show password"
                }
                className="text-slate-600 hover:text-blue-600"
              >
                {login.showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </button>
            }
          />

          {/* Login Message */}
          {login.message && (
            <p
              role={login.success ? "status" : "alert"}
              className={`rounded-lg p-3 text-sm ${
                login.success
                  ? "bg-green-50 text-green-800"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {login.message}
            </p>
          )}

          {/* Login Button */}
          <div className="pt-2">
            <Button
              type="submit"
              isLoading={login.isLoading}
              icon={<LogIn size={24} aria-hidden="true" />}
            >
              Login
            </Button>
          </div>

          {/* Forgot Password */}
          <div className="text-center">
            <Link
              to="/forgot-password"
              className="text-[16px] font-medium text-blue-600 underline-offset-4 transition hover:text-blue-800 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </form>

        {/* Footer */}
        <footer
          className="
  mt-6 flex items-center justify-center gap-2
  border-t border-slate-200 pt-4
  text-center text-xs text-slate-500
  sm:text-sm
"
        >
          <ShieldCheck
            size={26}
            className="shrink-0 text-blue-600"
            aria-hidden="true"
          />

          <span>Staff access to the PTC Accessories POS system.</span>
        </footer>
      </div>
    </section>
  );
}
