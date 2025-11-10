import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../axiosClient";
import Layout from "../../components/Layout";

export default function CreateFeedback() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(1);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: title.trim(),
        content: content.trim(),
        rating: Number(rating),
      };

      await axiosClient.post("/feedback/create", payload, {
        headers: {
          "Content-Type": "application/json", 
        },
      });

      toast.success("Feedback submitted successfully!");
      navigate("/feedback/list");
    } catch (err) {
      console.error("Error submitting feedback:", err);
      toast.error("Failed to submit feedback!");
    }
  };

  return (
    <Layout>
      <div className="max-w-lg mx-auto mt-10 bg-[#1e293b]/80 backdrop-blur-md border border-[#3b82f6]/30 rounded-2xl p-8 shadow-xl">
        <h2 className="text-2xl font-semibold text-[#60a5fa] mb-6 text-center">
          ✍️ Submit Feedback
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 rounded-lg bg-[#0f172a]/70 border border-[#334155] text-white placeholder-gray-400"
            required
          />
          <textarea
            placeholder="Your feedback"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            className="w-full p-3 rounded-lg bg-[#0f172a]/70 border border-[#334155] text-white placeholder-gray-400"
            required
          />
          <input
            type="number"
            min="1"
            max="5"
            placeholder="Rating (1-5)"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full p-3 rounded-lg bg-[#0f172a]/70 border border-[#334155] text-white placeholder-gray-400"
            required
          />

          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate("/feedback/list")}
              className="px-4 py-2 rounded-lg border border-[#3b82f6]/50 text-[#60a5fa] hover:bg-[#1e293b] transition"
            >
              👁️ View Feedbacks
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white rounded-lg hover:from-[#1d4ed8] hover:to-[#2563eb] transition"
            >
              ✅ Submit
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
