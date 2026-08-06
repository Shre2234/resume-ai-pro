import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCloudUploadAlt } from "react-icons/fa";

import DashboardLayout from "../../layouts/DashboardLayout";
import Button from "../../components/ui/Button";

import { useAuth } from "../../context/AuthContext";
import { uploadResume } from "../../services/resumeService";
import { analyzeResume } from "../../services/aiService";

export default function Upload() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload() {
    if (!file) {
      alert("Please select a resume.");
      return;
    }

    if (!user) {
      alert("Please login first.");
      return;
    }

    setLoading(true);

    try {
      // ==========================
      // Upload Resume to Supabase
      // ==========================
      const { error } = await uploadResume(file, user.id);

      if (error) {
        throw new Error(error.message);
      }

      // ==========================
      // Analyze Resume using FastAPI
      // ==========================
      const analysis = await analyzeResume(file);

      // ==========================
      // Save Resume Text
      // (Used by Job Match page)
      // ==========================
      localStorage.setItem(
        "resumeText",
        analysis.text
      );

      // ==========================
      // Save Full Analysis
      // (Used by Analysis page)
      // ==========================
      sessionStorage.setItem(
        "resumeAnalysis",
        JSON.stringify(analysis)
      );

      alert("Resume uploaded and analyzed successfully!");

      // Go to Analysis Page
      navigate("/analysis");

    } catch (err) {
      console.error(err);
      alert(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl">

        <h1 className="text-4xl font-bold text-slate-900">
          Upload Your Resume
        </h1>

        <p className="mt-3 text-slate-500">
          Upload your latest resume and let AI analyze it.
        </p>

        <div className="mt-10 rounded-3xl border-2 border-dashed border-blue-300 bg-white p-16 text-center shadow-md">

          <FaCloudUploadAlt
            size={70}
            className="mx-auto text-blue-600"
          />

          <h2 className="mt-6 text-2xl font-bold">
            Upload Resume
          </h2>

          <p className="mt-3 text-slate-500">
            PDF or DOCX (Maximum 5 MB)
          </p>

          <input
            id="resumeFile"
            type="file"
            accept=".pdf,.doc,.docx"
            className="mt-8 block mx-auto"
            onChange={(e) => setFile(e.target.files[0])}
          />

          {file && (
            <div className="mt-5 rounded-xl bg-blue-50 p-4">
              <p className="font-semibold text-blue-700">
                Selected File
              </p>

              <p className="mt-1 text-slate-700">
                {file.name}
              </p>
            </div>
          )}

          <div className="mt-8">
            <Button
              onClick={handleUpload}
              disabled={loading}
              className="w-full md:w-auto"
            >
              {loading
                ? "Analyzing Resume..."
                : "Upload & Analyze Resume"}
            </Button>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}