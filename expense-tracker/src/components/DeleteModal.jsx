// components/DeleteModal.jsx
// Pure Tailwind modal — no external library.

export default function DeleteModal({ expense, onConfirm, onCancel }) {
  if (!expense) return null;

  return (
    // Backdrop
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4"
      onClick={onCancel} // close on backdrop click
    >
      {/* Panel — stopPropagation prevents backdrop click from closing when clicking inside */}
      <div
        className="modal-content bg-white rounded-2xl shadow-xl max-w-sm w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center text-center gap-3">
          {/* Icon */}
          <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-3xl">
            🗑️
          </div>

          <h3 className="text-lg font-bold text-slate-800">Delete Expense?</h3>
          <p className="text-sm text-slate-500">
            This will permanently remove&nbsp;
            <strong className="text-slate-700">
              {expense.note || expense.category}
            </strong>.
            This action cannot be undone.
          </p>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 text-slate-700 font-semibold py-2.5 text-sm hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(expense.id)}
            className="flex-1 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2.5 text-sm shadow-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
