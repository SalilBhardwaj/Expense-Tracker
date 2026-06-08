// components/ExpenseChart.jsx
// Uses Chart.js loaded via CDN (window.Chart).
// Renders a doughnut chart of expenses by category.

import { useEffect, useRef } from 'react';
import { computeSummary, CATEGORY_COLORS, formatCurrency } from '../utils/formatters.js';

export default function ExpenseChart({ expenses }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const { byCategory } = computeSummary(expenses);
  const categories = Object.keys(byCategory);
  const totals = categories.map((c) => byCategory[c]);

  useEffect(() => {
    // Chart.js is loaded globally via CDN script tag in index.html
    const Chart = window.Chart;
    if (!Chart || !canvasRef.current) return;

    // Destroy previous chart instance before creating a new one
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    if (categories.length === 0) return;

    chartRef.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels: categories,
        datasets: [
          {
            data: totals,
            backgroundColor: categories.map((c) => CATEGORY_COLORS[c] || '#6b7280'),
            borderWidth: 2,
            borderColor: '#ffffff',
            hoverBorderWidth: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              boxHeight: 12,
              borderRadius: 6,
              useBorderRadius: true,
              padding: 16,
              font: { size: 12, family: 'system-ui' },
              color: '#64748b',
            },
          },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${formatCurrency(ctx.parsed)}`,
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expenses]);

  if (categories.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col items-center justify-center min-h-[280px]">
        <span className="text-4xl mb-3">📊</span>
        <p className="text-sm text-slate-400">No data to display.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-4">
        Spending by Category
      </h2>
      <div className="chart-container">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
