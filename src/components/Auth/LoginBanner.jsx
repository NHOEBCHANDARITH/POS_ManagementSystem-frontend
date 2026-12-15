import { Mail } from "lucide-react";
import logo from "../../asset/images/logo.png";
// import background from "../../asset/images/background.png";

export default function LoginBanner() {
  const supportEmail =
    import.meta.env.VITE_SUPPORT_EMAIL || "support@ptcaccessories.com";
  return (
    <section
      className="
    relative isolate hidden
    h-full w-full min-h-0 min-w-0
    flex-col items-center justify-center
    overflow-hidden
    bg-[#041f36] text-center text-white
    lg:flex lg:px-10 lg:py-6
    xl:px-12
  "
    >
      {/* Background Gradient */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_bottom_right,#0755aa_0%,transparent_55%),radial-gradient(ellipse_at_top_left,#0b438d_0%,transparent_45%)]
        "
      />

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -z-10
          -top-72 -left-52
          hidden lg:block
          h-[550px] w-[660px]
          rotate-[-30deg] rounded-full
          border-[42px] border-cyan-500/40
          shadow-[0_0_40px_#0ea5e9]
        "
      />

      {/* Main Content */}
      <div
        className="
          relative z-10 flex w-full
          flex-col items-center justify-center
          lg:min-h-0 lg:flex-1
        "
      >
        {/* Logo */}
        <img
          src={logo}
          alt="POS Accessories logo"
          className="
            mb-3 w-full object-contain
            max-w-[200px]
            sm:max-w-[300px]
            lg:max-h-[45vh] lg:max-w-[500px]
            xl:max-w-[610px]
          "
        />

        {/* Title */}
        {/* <h1 className="text-[clamp(38px,4.2vw,68px)] font-bold leading-tight tracking-tight">
          Login : <span className="italic text-cyan-400">PTC</span>
        </h1> */}

        {/* Divider */}
        <div
          aria-hidden="true"
          className="
            my-3 h-px w-2/3
            bg-linear-to-r
            from-transparent via-cyan-300
            to-transparent
          "
        />
      </div>

      {/* Footer Support Email */}
      <footer
        className="
          relative z-10 mt-4
          flex flex-wrap items-center
          justify-center gap-2
          text-xs sm:text-sm
          lg:mt-auto lg:pb-3 lg:text-base
        "
      >
        <Mail size={24} className="text-cyan-400" aria-hidden="true" />
        <span>Support Email:</span>
        <span className="text-cyan-300">{supportEmail}</span>
      </footer>
    </section>
  );
}
