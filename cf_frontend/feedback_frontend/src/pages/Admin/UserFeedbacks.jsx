import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import axiosClient from "../../axiosClient";
import ConfirmModal from "../../components/ConfirmModel";
import Layout from "../../components/Layout";

export default function AdminFeedbacks() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({ title: "", content: "", rating: 5 });
  const [showConfirm, setShowConfirm] = useState(null);
  const {userId} = useParams();

  const fetchAllFeedbacks = async () => {
    try {
      const res = await axiosClient.get(`/admin/feedbacks/user/${userId}`);
      setFeedbacks(res.data.content || []);
    } catch {
      toast.error("Failed to load feedbacks");
    }
  };

  useEffect(() => {
    fetchAllFeedbacks();
  }, []);

  const startEdit = (fb) => {
    setEditing(fb.id);
    setFormData({ title: fb.title, content: fb.content, rating: fb.rating });
  };

  const handleUpdate = async (id) => {
    try {
      await axiosClient.put(`/admin/feedbacks/${id}`, formData);
      toast.success("Feedback updated!");
      setEditing(null);
      fetchAllFeedbacks();
    } catch {
      toast.error("Update failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/admin/feedbacks/${id}`);
      toast.success("Feedback deleted!");
      setShowConfirm(null);
      fetchAllFeedbacks();
    } catch {
      toast.error("Failed to delete feedback");
    }
  };

  return (
    <Layout>
      <h2 className="text-3xl font-semibold mb-6 text-[#60a5fa] text-center">
        🛠 Admin Feedback Panel
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {feedbacks.map((fb) => (
          <div
            key={fb.id}
            className="bg-[#1e293b]/80 backdrop-blur-lg border border-[#3b82f6]/30 p-6 rounded-2xl shadow-md hover:-translate-y-1 transition"
          >
            {editing === fb.id ? (
              <>
                <input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2 mb-2 bg-[#0f172a]/60 border border-[#334155] rounded text-white"
                />
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full p-2 mb-2 bg-[#0f172a]/60 border border-[#334155] rounded text-white"
                />
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                  className="w-20 text-center p-2 mb-3 bg-[#0f172a]/60 border border-[#334155] rounded text-white"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdate(fb.id)}
                    className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-4 py-1 rounded text-white"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditing(null)}
                    className="bg-gray-600 px-4 py-1 rounded text-white"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-[#93c5fd] mb-2">{fb.title}</h3>
                <p className="text-gray-300 mb-3 line-clamp-3">{fb.content}</p>
                <p className="text-sm text-gray-400 mb-4">⭐ Rating: {fb.rating}</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => startEdit(fb)}
                    className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-4 py-1 rounded text-white"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setShowConfirm(fb.id)}
                    className="bg-gradient-to-r from-[#ef4444] to-[#f87171] px-4 py-1 rounded text-white"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {showConfirm && (
        <ConfirmModal
          title="Confirm Deletion"
          message="Are you sure you want to delete this feedback permanently?"
          onConfirm={() => handleDelete(showConfirm)}
          onCancel={() => setShowConfirm(null)}
        />
      )}
    </Layout>
  );
}
