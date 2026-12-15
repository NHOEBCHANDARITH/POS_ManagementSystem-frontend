import LoginBanner from "../../components/Auth/LoginBanner";
import LoginForm from "../../components/Auth/LoginForm";

export default function Loginpage({ onSuccess }) {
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
