import ProgressBar from "./ProgressBar";

export default function DashboardPreview() {
  return (
    <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">

      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Resume Analysis
        </h2>

        <p className="text-sm text-slate-500">
          AI Powered Resume Report
        </p>
      </div>

      {/* Resume Score */}

      <div className="mb-5">
        <div className="flex justify-between">
          <span className="font-medium">Resume Score</span>
          <span className="font-bold text-blue-600">94%</span>
        </div>

        <ProgressBar value={94} />
      </div>

      {/* ATS Score */}

      <div className="mb-5">
        <div className="flex justify-between">
          <span className="font-medium">ATS Score</span>
          <span className="font-bold text-green-600">91%</span>
        </div>

        <ProgressBar value={91} color="bg-green-500" />
      </div>

      {/* Job Match */}

      <div className="mb-6">
        <div className="flex justify-between">
          <span className="font-medium">Job Match</span>
          <span className="font-bold text-orange-500">88%</span>
        </div>

        <ProgressBar value={88} color="bg-orange-400" />
      </div>

      <hr className="my-6" />

      <h3 className="mb-3 font-semibold">
        Skills Detected
      </h3>

      <div className="flex flex-wrap gap-2">

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
          Python
        </span>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
          React
        </span>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
          FastAPI
        </span>

        <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-600">
          Docker Missing
        </span>

      </div>

      <div className="mt-6 rounded-xl bg-blue-50 p-4">

        <h4 className="font-semibold text-blue-700">
          AI Recommendation
        </h4>

        <p className="mt-2 text-sm text-slate-600">
          Add Docker and AWS to improve your ATS score by approximately
          8–10%.
        </p>

      </div>

    </div>
  );
}