import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../axiosClient";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    const res = await axiosClient.get(`/admin/users?page=${page}&size=10`);
    setUsers(res.data.content);
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  return (
    <div className="min-h-screen bg-background text-textLight p-6">
      <h1 className="text-3xl font-bold text-accent mb-6">Admin Dashboard</h1>

      <div className="overflow-x-auto bg-card rounded-xl shadow-xl p-4">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-800 text-gray-300">
            <tr>
              <th className="p-3">Username</th>
              <th className="p-3">Email</th>
              <th className="p-3">Feedback Count</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.userId} className="border-b border-slate-700 hover:bg-slate-800 transition">
                <td className="p-3">{user.username}</td>
                <td className="p-3 text-gray-400">{user.email}</td>
                <td className="p-3 text-center">{user.feedbackCount}</td>
                <td className="p-3">
                  <button
                    onClick={() => navigate(`/admin/feedbacks/${user.userId}`)}
                    className="bg-accent px-3 py-1 rounded hover:bg-blue-400 transition"
                  >
                    View Feedbacks
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between mt-4">
          <button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 bg-slate-700 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-accent rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
