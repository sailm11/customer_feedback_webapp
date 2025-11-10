
export default function ConfirmModal({ title, message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
      <div className="bg-[#1e293b] p-8 rounded-2xl shadow-lg border border-[#3b82f6]/30 w-96">
        <h3 className="text-xl text-[#60a5fa] font-semibold mb-2">{title}</h3>
        <p className="text-gray-300 mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500 transition"
          >
            No
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-gradient-to-r from-[#ef4444] to-[#f87171] rounded text-white hover:from-[#dc2626] hover:to-[#f43f5e] transition"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}
