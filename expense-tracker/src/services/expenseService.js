// services/expenseService.js
// Central service layer — all API calls live here.
// Swap BASE_URL for your deployed backend.

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Generic fetch wrapper with error handling.
 * Always returns parsed JSON or throws a readable Error.
 */
async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const defaultHeaders = { 'Content-Type': 'application/json' };

  const res = await fetch(url, {
    ...options,
    headers: { ...defaultHeaders, ...options.headers },
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.message || `Request failed: ${res.status}`);
  }

  // 204 No Content — nothing to parse
  if (res.status === 204) return null;

  return res.json();
}

/** GET /api/expenses — fetch all expenses */
export async function fetchExpenses() {
  return request('/expenses');
}

/** POST /api/expenses — create a new expense */
export async function createExpense(data) {
  return request('/expenses', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/** PUT /api/expenses/:id — update an existing expense */
export async function updateExpense(id, data) {
  return request(`/expenses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/** DELETE /api/expenses/:id — remove an expense */
export async function deleteExpense(id) {
  return request(`/expenses/${id}`, { method: 'DELETE' });
}
