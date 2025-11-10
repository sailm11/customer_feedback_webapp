import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axiosClient from "../axiosClient";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }
    setLoading(true);
    try {
      await axiosClient.post("/auth/signup", { username, email, password });
      toast.success("Registration successful! 🎉 Please login now.");
      navigate("/login");
    } catch (err) {
      const msg =
        err.response?.data?.message || "Something went wrong during signup.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex items-center justify-center p-4 text-textLight">
      <div className="bg-[#1e293b]/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-[#3b82f6]/30 w-full max-w-md transition-all duration-300 hover:scale-[1.02]">
        <h1 className="text-3xl font-semibold text-center text-[#60a5fa] mb-2">Create Account 🪄</h1>
        <p className="text-gray-400 text-center mb-8">Join us and share your feedbacks</p>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="relative">
            <input
              id="username"
              type="text"
              className="peer w-full p-3 bg-[#0f172a]/60 text-white rounded-md border border-[#334155] focus:border-[#3b82f6] outline-none placeholder-transparent transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              required
            />
            <label
              htmlFor="username"
              className="absolute left-3 -top-2.5 bg-[#1e293b] px-1 text-sm text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-gray-300 transition-all"
            >
              Username
            </label>
          </div>

          <div className="relative">
            <input
              id="email"
              type="email"
              className="peer w-full p-3 bg-[#0f172a]/60 text-white rounded-md border border-[#334155] focus:border-[#3b82f6] outline-none placeholder-transparent transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
            <label
              htmlFor="email"
              className="absolute left-3 -top-2.5 bg-[#1e293b] px-1 text-sm text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-gray-300 transition-all"
            >
              Email (optional)
            </label>
          </div>

          <div className="relative">
            <input
              id="password"
              type="password"
              className="peer w-full p-3 bg-[#0f172a]/60 text-white rounded-md border border-[#334155] focus:border-[#3b82f6] outline-none placeholder-transparent transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />
            <label
              htmlFor="password"
              className="absolute left-3 -top-2.5 bg-[#1e293b] px-1 text-sm text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-gray-300 transition-all"
            >
              Password
            </label>
          </div>

          <div className="relative">
            <input
              id="confirm"
              type="password"
              className="peer w-full p-3 bg-[#0f172a]/60 text-white rounded-md border border-[#334155] focus:border-[#3b82f6] outline-none placeholder-transparent transition-all"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm Password"
              required
            />
            <label
              htmlFor="confirm"
              className="absolute left-3 -top-2.5 bg-[#1e293b] px-1 text-sm text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-gray-300 transition-all"
            >
              Confirm Password
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#60a5fa] text-white py-3 rounded-lg font-semibold shadow-lg shadow-blue-900/40 hover:from-[#1d4ed8] hover:to-[#3b82f6] transition-all duration-300 disabled:opacity-60"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-[#60a5fa] hover:underline">
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}
