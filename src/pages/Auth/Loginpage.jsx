import { useEffect } from "react";
import LoginBanner from "../../components/Auth/LoginBanner";
import LoginForm from "../../components/Auth/LoginForm";

export default function Loginpage({ onSuccess }) {
  useEffect(() => {
    import("../../routes/POSRoutes").catch((error) => {
      console.error("POS workspace preload failed:", error);
    });
  }, []);

  return (
    <main
      className="
        grid min-h-dvh w-full grid-cols-1
        bg-[#edf3fc]
        lg:h-dvh
        lg:grid-cols-2
        lg:grid-rows-[minmax(0,1fr)]
        lg:overflow-hidden
      "
    >
      <LoginBanner />
      <LoginForm onSuccess={onSuccess} />
    </main>
  );
}
