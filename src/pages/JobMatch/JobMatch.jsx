import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

export default function JobMatch() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function analyzeMatch() {
    const resumeText = localStorage.getItem("resumeText");

    if (!resumeText) {
      alert("Please upload a resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please paste a job description.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/job-match", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resume_text: resumeText,
          job_description: jobDescription,
        }),
      });

      const data = await response.json();
      setResult(data);

    } catch (error) {
      console.error(error);
      alert("Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardLayout>

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold">
          AI Job Match
        </h1>

        <p className="text-gray-500 mt-2">
          Paste any job description and compare it with your resume.
        </p>

        <textarea
          rows={12}
          className="w-full mt-8 border rounded-xl p-5"
          placeholder="Paste Job Description Here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />

        <button
          onClick={analyzeMatch}
          className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
        >
          {loading ? "Analyzing..." : "Analyze Match"}
        </button>

        {result && (

          <div className="mt-10 space-y-8">

            <div className="bg-white rounded-xl shadow p-8">

              <h2 className="text-2xl font-bold">
                Match Score
              </h2>

              <div className="text-7xl text-blue-600 font-bold mt-5">
                {result.match_score}%
              </div>

            </div>

            <div className="bg-white rounded-xl shadow p-8">

              <h2 className="text-2xl font-bold mb-4">
                Matching Skills
              </h2>

              <div className="flex flex-wrap gap-3">

                {result.matched_skills.map((skill) => (

                  <span
                    key={skill}
                    className="bg-green-100 text-green-700 px-4 py-2 rounded-full"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

            <div className="bg-white rounded-xl shadow p-8">

              <h2 className="text-2xl font-bold text-red-600 mb-4">
                Missing Skills
              </h2>

              <div className="flex flex-wrap gap-3">

                {result.missing_skills.map((skill) => (

                  <span
                    key={skill}
                    className="bg-red-100 text-red-700 px-4 py-2 rounded-full"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

            <div className="bg-white rounded-xl shadow p-8">

              <h2 className="text-2xl font-bold">
                AI Recommendations
              </h2>

              <ul className="list-disc mt-5 pl-6">

                {result.recommendations.map((item, index) => (

                  <li key={index}>
                    {item}
                  </li>

                ))}

              </ul>

            </div>

          </div>

        )}

      </div>

    </DashboardLayout>
  );
}