import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../axiosClient";
import Layout from "../../components/Layout";

export default function MyFeedbacks() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [editingFeedback, setEditingFeedback] = useState(null);
  const [updatedFeedback, setUpdatedFeedback] = useState({
    title: "",
    content: "",
    rating: 1,
  });
  const navigate = useNavigate();

  const fetchFeedbacks = async () => {
    try {
      const res = await axiosClient.get("/feedback/get");
      const data = Array.isArray(res.data)
        ? res.data
        : res.data.content || [];
      setFeedbacks(data);
    } catch (err) {
      console.error("Failed to fetch feedbacks:", err);
      toast.error("Failed to load feedbacks!");
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  // Open modal and preload feedback data
  const openEditModal = (fb) => {
    setEditingFeedback(fb);
    setUpdatedFeedback({
      title: fb.title,
      content: fb.content,
      rating: fb.rating,
    });
  };

  // Close modal
  const closeModal = () => {
    setEditingFeedback(null);
  };

  // Handle update form submission
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.put(
        `/feedback/${editingFeedback.id}`,
        updatedFeedback,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      toast.success("Feedback updated successfully!");
      closeModal();
      fetchFeedbacks(); // reload list
    } catch (err) {
      console.error("Update failed:", err);
      toast.error("Failed to update feedback!");
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold text-[#60a5fa]">💬 My Feedbacks</h2>
        <button
          onClick={() => navigate("/feedback/create")}
          className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white px-4 py-2 rounded-lg hover:from-[#1d4ed8] hover:to-[#2563eb] transition"
        >
          ➕ Add Feedback
        </button>
      </div>

      {feedbacks.length === 0 ? (
        <p className="text-gray-400 text-center">No feedbacks yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {feedbacks.map((fb) => (
            <div
              key={fb.id}
              className="bg-[#1e293b]/80 border border-[#3b82f6]/30 rounded-2xl p-6 shadow hover:-translate-y-1 transition"
            >
              <h3 className="text-lg font-semibold text-[#93c5fd] mb-1">
                {fb.title}
              </h3>
              <p className="text-gray-300 mb-2 line-clamp-2">{fb.content}</p>
              <p className="text-sm text-gray-400">⭐ {fb.rating}</p>
              <p className="text-xs text-gray-500 italic mt-1">
                Created: {new Date(fb.createdAt).toLocaleString()}
              </p>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => openEditModal(fb)}
                  className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white px-3 py-1 rounded-md text-sm hover:from-[#1d4ed8] hover:to-[#2563eb]"
                >
                  ✏️ Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ✅ Modal for Editing Feedback */}
      {editingFeedback && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-[#1e293b]/90 backdrop-blur-md border border-[#3b82f6]/40 rounded-2xl p-8 w-[400px] shadow-xl relative">
            <h2 className="text-2xl font-semibold text-[#60a5fa] mb-4 text-center">
              ✏️ Edit Feedback
            </h2>

            <form onSubmit={handleUpdate} className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={updatedFeedback.title}
                onChange={(e) =>
                  setUpdatedFeedback({
                    ...updatedFeedback,
                    title: e.target.value,
                  })
                }
                className="w-full p-3 rounded-lg bg-[#0f172a]/70 border border-[#334155] text-white placeholder-gray-400"
                required
              />

              <textarea
                placeholder="Content"
                value={updatedFeedback.content}
                onChange={(e) =>
                  setUpdatedFeedback({
                    ...updatedFeedback,
                    content: e.target.value,
                  })
                }
                rows="4"
                className="w-full p-3 rounded-lg bg-[#0f172a]/70 border border-[#334155] text-white placeholder-gray-400"
                required
              />

              <input
                type="number"
                min="1"
                max="5"
                value={updatedFeedback.rating}
                onChange={(e) =>
                  setUpdatedFeedback({
                    ...updatedFeedback,
                    rating: e.target.value,
                  })
                }
                className="w-full p-3 rounded-lg bg-[#0f172a]/70 border border-[#334155] text-white placeholder-gray-400"
                required
              />

              <div className="flex justify-between mt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-lg border border-[#3b82f6]/50 text-[#60a5fa] hover:bg-[#1e293b] transition"
                >
                  ❌ Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white rounded-lg hover:from-[#1d4ed8] hover:to-[#2563eb] transition"
                >
                  ✅ Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
