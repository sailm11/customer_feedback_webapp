import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8081/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      localStorage.clear();
      toast.success("Logged out successfully!");
      navigate("/login");
    } catch {
      toast.error("Logout failed!");
    }
  };

  return (
    <nav className="bg-[#0f172a]/80 backdrop-blur-lg border-b border-[#334155]/60 shadow-md py-3 px-6 flex justify-between items-center">
      <h1
        onClick={() => navigate("/")}
        className="text-[#60a5fa] font-semibold text-xl cursor-pointer"
      >
        Feedback Portal
      </h1>

<div className="flex items-center gap-4">
        {/* {role === "ROLE_USER" && (
          <button
            onClick={() => navigate("/feedback/create")}
            className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white px-4 py-2 rounded-lg hover:from-[#1d4ed8] hover:to-[#2563eb] transition"
          >
            Submit Feedback
          </button>
        )} */} 

        {role === "ROLE_ADMIN" && (
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white px-4 py-2 rounded-lg hover:from-[#15803d] hover:to-[#166534] transition"
          >
            Dashboard
          </button>
        )}

        {username && (
          <span className="text-gray-300 text-sm italic">
            Hi, {username}
          </span>
        )}

        <button
          onClick={handleLogout}
          className="bg-gradient-to-r from-[#ef4444] to-[#f87171] text-white px-3 py-2 rounded-lg hover:from-[#dc2626] hover:to-[#f43f5e] transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
