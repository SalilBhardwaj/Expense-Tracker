// hooks/useExpenses.js
// Single source of truth for expense data.
// Components consume this hook — none of them call the service directly.

import { useState, useEffect, useCallback } from 'react';
import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from '../services/expenseService.js';

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load all expenses from the backend on mount
  const loadExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchExpenses();
      // Sort newest first by date, then by id as tiebreaker
      const sorted = [...data].sort((a, b) => {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return b.id - a.id;
      });
      setExpenses(sorted);
    } catch (err) {
      setError(err.message || 'Failed to load expenses.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  /** Add a new expense and prepend it to the list */
  const addExpense = useCallback(async (formData) => {
    const created = await createExpense(formData);
    setExpenses((prev) =>
      [created, ...prev].sort((a, b) => {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return b.id - a.id;
      })
    );
    return created;
  }, []);

  /** Update an expense in-place */
  const editExpense = useCallback(async (id, formData) => {
    const updated = await updateExpense(id, formData);
    setExpenses((prev) =>
      prev
        .map((e) => (e.id === id ? updated : e))
        .sort((a, b) => {
          if (b.date !== a.date) return b.date.localeCompare(a.date);
          return b.id - a.id;
        })
    );
    return updated;
  }, []);

  /** Remove an expense by id */
  const removeExpense = useCallback(async (id) => {
    await deleteExpense(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return {
    expenses,
    loading,
    error,
    reload: loadExpenses,
    addExpense,
    editExpense,
    removeExpense,
  };
}
