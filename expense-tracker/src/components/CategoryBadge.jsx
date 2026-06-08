// components/CategoryBadge.jsx
import { CATEGORY_COLORS } from '../utils/formatters.js';

// Lightweight pastel background derived from the accent color
const BG_OPACITY = '18'; // hex opacity ~10%

export default function CategoryBadge({ category }) {
  const color = CATEGORY_COLORS[category] || '#6b7280';

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"
      style={{
        color,
        backgroundColor: `${color}${BG_OPACITY}`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      {category}
    </span>
  );
}
