// pages/Dashboard.jsx
// Top-level page — wires together all child components.

import { useState } from 'react';
import Header from '../components/Header.jsx';
import SummaryCards from '../components/SummaryCards.jsx';
import ExpenseForm from '../components/ExpenseForm.jsx';
import FiltersBar from '../components/FiltersBar.jsx';
import ExpenseTable from '../components/ExpenseTable.jsx';
import ExpenseChart from '../components/ExpenseChart.jsx';
import DeleteModal from '../components/DeleteModal.jsx';
import { useExpenses } from '../hooks/useExpenses.js';
import { useFilters } from '../hooks/useFilters.js';

export default function Dashboard() {
  const { expenses, loading, error, addExpense, editExpense, removeExpense } = useExpenses();
  const { filters, setFilter, clearFilters, filtered } = useFilters(expenses);

  // The expense currently being edited (null = add mode)
  const [editingExpense, setEditingExpense] = useState(null);
  // The expense pending deletion confirmation
  const [pendingDelete, setPendingDelete] = useState(null);
  // Inline action feedback
  const [actionError, setActionError] = useState(null);

  // ── Form submit handler (handles both add and edit) ───────────────────────
  async function handleFormSubmit(formData) {
    setActionError(null);
    try {
      if (editingExpense) {
        await editExpense(editingExpense.id, formData);
        setEditingExpense(null);
      } else {
        await addExpense(formData);
      }
    } catch (err) {
      setActionError(err.message);
      throw err; // Let the form also show the error
    }
  }

  // ── Delete flow ───────────────────────────────────────────────────────────
  async function handleConfirmDelete(id) {
    setActionError(null);
    try {
      await removeExpense(id);
      setPendingDelete(null);
    } catch (err) {
      setActionError(err.message);
      setPendingDelete(null);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header totalCount={expenses.length} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        {/* Global action error (outside the form) */}
        {actionError && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 text-sm text-rose-600 flex items-center justify-between">
            <span>{actionError}</span>
            <button onClick={() => setActionError(null)} className="text-rose-400 hover:text-rose-600 ml-4">✕</button>
          </div>
        )}

        {/* ── Summary cards ── */}
        <SummaryCards expenses={expenses} />

        {/* ── Two-column layout: Form + Chart ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ExpenseForm
              onSubmit={handleFormSubmit}
              editingExpense={editingExpense}
              onCancelEdit={() => setEditingExpense(null)}
            />
          </div>
          <div>
            <ExpenseChart expenses={expenses} />
          </div>
        </div>

        {/* ── Filters ── */}
        <FiltersBar
          filters={filters}
          setFilter={setFilter}
          clearFilters={clearFilters}
          resultCount={filtered.length}
        />

        {/* ── Expense table ── */}
        <ExpenseTable
          expenses={filtered}
          loading={loading}
          error={error}
          hasFilters={
            filters.category !== 'All' ||
            filters.dateRange !== 'thisMonth' ||
            !!filters.search
          }
          onEdit={(expense) => {
            setEditingExpense(expense);
            // Scroll to form on mobile
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onDelete={setPendingDelete}
        />
      </main>

      {/* ── Delete confirmation modal ── */}
      <DeleteModal
        expense={pendingDelete}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
