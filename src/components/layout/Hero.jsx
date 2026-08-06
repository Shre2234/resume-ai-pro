import DashboardPreview from "../ui/DashboardPreview";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 py-28 lg:grid-cols-2 lg:px-16">

        {/* LEFT CONTENT */}

        <div>

          {/* Badge */}

          <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            🚀 AI Powered Career Assistant
          </div>

          {/* Heading */}

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-slate-900 lg:text-7xl">
            Land Your Dream Job
            <br />
            <span className="text-blue-600">
              with AI
            </span>
          </h1>

          {/* Description */}

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            Analyze your resume, improve your ATS score, compare it against
            job descriptions, and receive AI-powered suggestions to increase
            your chances of landing interviews.
          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-4">

            <Button variant="primary">
              Upload Resume
            </Button>

            <Button variant="secondary">
              View Demo
            </Button>

          </div>

          {/* Stats */}

          <div className="mt-12 flex flex-wrap gap-10">

            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                10K+
              </h2>
              <p className="text-slate-500">
                Resumes Analyzed
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                96%
              </h2>
              <p className="text-slate-500">
                ATS Accuracy
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                5K+
              </h2>
              <p className="text-slate-500">
                Interview Questions
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT CONTENT */}

        <div className="flex justify-center lg:justify-end">
          <DashboardPreview />
        </div>

      </div>
    </section>
  );
}