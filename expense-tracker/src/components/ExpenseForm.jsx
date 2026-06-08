// components/ExpenseForm.jsx
// Handles both "add new" and "edit existing" modes.
// editingExpense prop = null → add mode; object → edit mode.

import { useState, useEffect } from 'react';
import { CATEGORIES, todayISO } from '../utils/formatters.js';

const EMPTY_FORM = {
  amount: '',
  category: '',
  date: '',
  note: '',
};

function FormField({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">{label}</label>
      {children}
      {error && <span className="text-xs text-rose-500 mt-0.5">{error}</span>}
    </div>
  );
}

function validate(form) {
  const errors = {};
  const amount = parseFloat(form.amount);

  if (!form.amount || isNaN(amount) || amount <= 0) {
    errors.amount = 'Amount must be a positive number.';
  }
  if (!form.category) {
    errors.category = 'Please select a category.';
  }
  if (!form.date) {
    errors.date = 'Please pick a date.';
  } else if (form.date > todayISO()) {
    errors.date = 'Date cannot be in the future.';
  }
  return errors;
}

const inputCls =
  'w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent';

export default function ExpenseForm({ onSubmit, editingExpense, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Populate form when entering edit mode
  useEffect(() => {
    if (editingExpense) {
      setForm({
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date,
        note: editingExpense.note || '',
      });
      setErrors({});
    } else {
      setForm(EMPTY_FORM);
      setErrors({});
    }
  }, [editingExpense]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        amount: parseFloat(form.amount),
        category: form.category,
        date: form.date,
        note: form.note.trim(),
      });
      if (!editingExpense) setForm(EMPTY_FORM); // Only clear on add
    } catch (err) {
      setErrors({ submit: err.message || 'Something went wrong.' });
    } finally {
      setSubmitting(false);
    }
  }

  const isEditing = !!editingExpense;

  return (
    <div className={`bg-white rounded-2xl border shadow-sm p-6 ${isEditing ? 'border-emerald-300 ring-2 ring-emerald-100' : 'border-slate-200'}`}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-bold text-slate-800">
          {isEditing ? '✏️ Edit Expense' : '+ Add Expense'}
        </h2>
        {isEditing && (
          <button
            onClick={onCancelEdit}
            className="text-xs text-slate-500 hover:text-slate-700 underline"
          >
            Cancel edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Amount */}
        <FormField label="Amount (₹)" error={errors.amount}>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="e.g. 250"
            min="0.01"
            step="0.01"
            className={inputCls}
          />
        </FormField>

        {/* Category */}
        <FormField label="Category" error={errors.category}>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputCls}
          >
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </FormField>

        {/* Date */}
        <FormField label="Date" error={errors.date}>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            max={todayISO()}
            className={inputCls}
          />
        </FormField>

        {/* Note */}
        <FormField label="Note (optional)" error={errors.note}>
          <input
            type="text"
            name="note"
            value={form.note}
            onChange={handleChange}
            placeholder="e.g. Lunch at cafe"
            maxLength={120}
            className={inputCls}
          />
        </FormField>

        {/* Submit error */}
        {errors.submit && (
          <div className="sm:col-span-2 bg-rose-50 border border-rose-200 rounded-lg px-4 py-2 text-sm text-rose-600">
            {errors.submit}
          </div>
        )}

        {/* Submit button */}
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting
              ? isEditing ? 'Saving…' : 'Adding…'
              : isEditing ? 'Save Changes' : 'Add Expense'}
          </button>
        </div>
      </form>
    </div>
  );
}
