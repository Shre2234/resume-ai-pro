export default function Footer() {
  return (
    <footer className="bg-slate-900 py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-8 md:flex-row">

        <div>
          <h2 className="text-2xl font-bold text-blue-400">
            ResumeAI Pro
          </h2>

          <p className="mt-2 text-slate-400">
            AI-powered resume optimization for modern professionals.
          </p>
        </div>

        <p className="text-slate-500">
          © 2026 ResumeAI Pro. All rights reserved.
        </p>

      </div>
    </footer>
  );
}