import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUpload,
  FaChartLine,
  FaBriefcase,
  FaUserTie,
  FaUser,
  FaCog,
} from "react-icons/fa";

const menu = [
  {
    icon: <FaHome />,
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    icon: <FaUpload />,
    label: "Upload Resume",
    path: "/upload",
  },
  {
    icon: <FaChartLine />,
    label: "ATS Analysis",
    path: "/analysis",
  },
  {
    icon: <FaBriefcase />,
    label: "Job Match",
    path: "/jobs",
  },
  {
    icon: <FaUserTie />,
    label: "Interview Prep",
    path: "/interview",
  },
  {
    icon: <FaUser />,
    label: "Profile",
    path: "/profile",
  },
];

export default function Sidebar() {
  return (
    <aside className="h-screen w-72 border-r border-slate-200 bg-white p-6">

      <h1 className="mb-10 text-3xl font-bold text-blue-600">
        ResumeAI Pro
      </h1>

      <nav className="space-y-3">

        {menu.map((item) => (
        <NavLink
  key={item.label}
  to={item.path}
  className={({ isActive }) =>
    `flex w-full items-center gap-4 rounded-xl px-4 py-3 transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
    }`
  }
>
  {item.icon}
  {item.label}
</NavLink>
        ))}

      </nav>

    </aside>
  );
}