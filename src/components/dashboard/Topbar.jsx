import { FaBell, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { signOut } from "../../services/authService";

export default function Topbar() {
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut();

    navigate("/login");
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-5">

      <div>
        <h2 className="text-3xl font-bold">
          Welcome Back 👋
        </h2>

        <p className="text-slate-500">
          Your AI Career Assistant
        </p>
      </div>

      <div className="flex items-center gap-6">

        <FaBell
          className="text-2xl text-slate-600"
        />

        <FaUserCircle
          className="text-3xl text-slate-600"
        />

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </header>
  );
}