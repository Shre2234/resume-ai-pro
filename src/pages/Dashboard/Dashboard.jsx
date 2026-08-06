import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import StatCard from "../../components/dashboard/StatCard";
import AnalyticsChart from "../../components/dashboard/AnalyticsChart";
import AICoach from "../../components/dashboard/AICoach";
import RecentUploads from "../../components/dashboard/RecentUploads";
import ATSGauge from "../../components/dashboard/ATSGauge";
import JobGauge from "../../components/dashboard/JobGauge";
import QuickActions from "../../components/dashboard/QuickActions";

import { getDashboardData } from "../../services/dashboardService";

import {
  FaFileAlt,
  FaRobot,
  FaBriefcase,
  FaChartLine,
} from "react-icons/fa";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const data = await getDashboardData();
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <DashboardLayout>
      {/* ================= HEADER ================= */}

      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h1 className="text-4xl font-bold text-slate-900">
            Welcome Back 👋
          </h1>

          <p className="mt-2 text-lg text-slate-500">
            Monitor your resume performance and AI career insights.
          </p>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 text-white shadow-xl">

          <p className="text-sm uppercase tracking-widest opacity-80">
            ResumeAI Pro
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            AI Career Assistant
          </h2>

          <p className="mt-2 text-sm opacity-90">
            Resume • ATS • Job Match • AI
          </p>

        </div>

      </div>

      {/* ================= STAT CARDS ================= */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Resume Score"
          value={loading ? "..." : `${stats.resume_score}%`}
          color="text-blue-600"
          icon={<FaFileAlt className="text-3xl text-blue-600" />}
        />

        <StatCard
          title="ATS Score"
          value={loading ? "..." : `${stats.ats_score}%`}
          color="text-green-600"
          icon={<FaChartLine className="text-3xl text-green-600" />}
        />

        <StatCard
          title="Job Match"
          value={loading ? "..." : `${stats.job_match}%`}
          color="text-orange-500"
          icon={<FaBriefcase className="text-3xl text-orange-500" />}
        />

        <StatCard
          title="AI Reviews"
          value={loading ? "..." : stats.ai_reviews}
          color="text-purple-600"
          icon={<FaRobot className="text-3xl text-purple-600" />}
        />

      </div>

      {/* ================= GAUGES ================= */}

      <div className="mt-10 grid gap-6 lg:grid-cols-2">

        <ATSGauge
          score={loading ? 0 : stats.ats_score}
          title="ATS Score"
        />

        <JobGauge
          score={loading ? 0 : stats.job_match}
          title="Job Match"
        />

      </div>

      {/* ================= ANALYTICS ================= */}

      <div className="mt-10 grid gap-6 xl:grid-cols-3">

        <div className="xl:col-span-2 rounded-3xl bg-white p-6 shadow-lg">

          <h2 className="mb-6 text-2xl font-bold text-slate-900">
            Resume Analytics
          </h2>

          <AnalyticsChart />

        </div>

        <AICoach />

      </div>

      {/* ================= QUICK ACTIONS ================= */}

      <div className="mt-10">
        <QuickActions />
      </div>

      {/* ================= RECENT UPLOADS ================= */}

      <div className="mt-10">
        <RecentUploads
          latestResume={
            loading ? "Loading..." : stats.latest_resume
          }
          uploadedOn={
            loading ? "" : stats.uploaded_on
          }
        />
      </div>

    </DashboardLayout>
  );
}