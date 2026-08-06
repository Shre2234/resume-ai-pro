import Button from "../ui/Button";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <h1 className="text-3xl font-bold text-blue-600">
          ResumeAI Pro
        </h1>

        <div className="flex items-center gap-8 text-slate-700">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">About</a>

          <Button variant="outline">
            Login
          </Button>

          <Button>
            Get Started
          </Button>
        </div>

      </div>
    </nav>
  );
}