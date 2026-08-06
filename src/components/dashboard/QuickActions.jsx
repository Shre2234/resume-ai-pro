import { useNavigate } from "react-router-dom";
import {
  FaUpload,
  FaBriefcase,
  FaRobot,
  FaMicrophone,
  FaHistory,
  FaUserGraduate,
} from "react-icons/fa";

export default function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Upload Resume",
      icon: <FaUpload size={24} />,
      route: "/upload",
      color: "bg-blue-500",
    },
    {
      title: "Job Match",
      icon: <FaBriefcase size={24} />,
      route: "/job-match",
      color: "bg-green-500",
    },
    {
      title: "AI Rewrite",
      icon: <FaRobot size={24} />,
      route: "/analysis",
      color: "bg-purple-500",
    },
    {
      title: "Interview Prep",
      icon: <FaMicrophone size={24} />,
      route: "/interview",
      color: "bg-orange-500",
    },
    {
      title: "Resume History",
      icon: <FaHistory size={24} />,
      route: "/profile",
      color: "bg-pink-500",
    },
    {
      title: "Career Coach",
      icon: <FaUserGraduate size={24} />,
      route: "/analysis",
      color: "bg-indigo-500",
    },
  ];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
        {actions.map((action) => (
          <button
            key={action.title}
            onClick={() => navigate(action.route)}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div
              className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full text-white ${action.color}`}
            >
              {action.icon}
            </div>

            <h3 className="font-semibold text-slate-800">
              {action.title}
            </h3>
          </button>
        ))}
      </div>
    </div>
  );
}