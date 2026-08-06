export default function AICoach() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">

      <div className="flex items-center gap-3">

        <div className="rounded-xl bg-blue-100 p-3 text-2xl">
          🤖
        </div>

        <div>
          <h2 className="text-xl font-bold">
            AI Resume Coach
          </h2>

          <p className="text-sm text-slate-500">
            Personalized Suggestions
          </p>
        </div>

      </div>

      <ul className="mt-6 space-y-4">

        <li>✅ Add Docker to your technical skills.</li>

        <li>✅ Mention AWS or Azure experience.</li>

        <li>✅ Quantify project achievements.</li>

        <li>✅ Improve ATS keyword coverage.</li>

      </ul>

      <div className="mt-8 rounded-xl bg-blue-50 p-4">

        <h3 className="font-semibold text-blue-700">
          Estimated ATS Improvement
        </h3>

        <p className="mt-2 text-3xl font-bold text-blue-600">
          91% → 97%
        </p>

      </div>

    </div>
  );
}