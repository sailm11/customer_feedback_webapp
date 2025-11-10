import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../axiosClient";

export default function PublicFeedback() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    api.get("/feedback/public").then((r) => setItems(r.data.content));
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-indigo-700">Public Feedback</h1>
        <Link
          to="/me"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          My Feedback
        </Link>
      </div>

      <div className="grid gap-4">
        {items.map((f) => (
          <div
            key={f.id}
            className="bg-white rounded-xl shadow-md p-5 border border-gray-100"
          >
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="text-gray-600 mt-1">{f.content}</p>
            <div className="text-sm text-gray-500 mt-2 flex justify-between">
              <span>{f.rating ?? "-"} ★</span>
              <span>by {f.userName}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
