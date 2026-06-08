// hooks/useFilters.js
// Manages all filter state and returns a filtered expense list.

import { useState, useMemo } from 'react';
import { currentMonthKey } from '../utils/formatters.js';

const DEFAULT_FILTERS = {
  category: 'All',
  dateRange: 'thisMonth', // 'thisMonth' | 'lastMonth' | 'custom' | 'all'
  startDate: '',
  endDate: '',
  search: '',
};

export function useFilters(expenses) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const setFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      // Category filter
      if (filters.category !== 'All' && e.category !== filters.category) return false;

      // Date range filter
      if (filters.dateRange === 'thisMonth') {
        if (!e.date?.startsWith(currentMonthKey())) return false;
      } else if (filters.dateRange === 'lastMonth') {
        const now = new Date();
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const key = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;
        if (!e.date?.startsWith(key)) return false;
      } else if (filters.dateRange === 'custom') {
        if (filters.startDate && e.date < filters.startDate) return false;
        if (filters.endDate && e.date > filters.endDate) return false;
      }

      // Search filter (case-insensitive match on note)
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const noteMatch = e.note?.toLowerCase().includes(q);
        const categoryMatch = e.category?.toLowerCase().includes(q);
        if (!noteMatch && !categoryMatch) return false;
      }

      return true;
    });
  }, [expenses, filters]);

  return { filters, setFilter, clearFilters, filtered };
}
