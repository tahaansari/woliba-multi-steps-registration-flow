import logo from "../assets/logo.png";
import background from "../assets/bg.svg";

export default function RegistrationLayout({ children }) {
  return (
    <div className="relative min-h-screen bg-[#FAFAFA] overflow-hidden">
      <img
        src={background}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
      />

      <header className="absolute top-8 left-8 z-10">
        <img src={logo} alt="Woliba" className="w-[130px]" />
      </header>

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4">{children}</main>
    </div>
  );
}
