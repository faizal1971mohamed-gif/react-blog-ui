// Props: categories, counts (object), active, onSelect
export default function CategoryFilter({ categories, counts, active, onSelect }) {
  return (
    <div className="filter-group" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={category === active ? 'chip active' : 'chip'}
          aria-pressed={category === active}
          onClick={() => onSelect(category)}
        >
          {category} <span className="chip-count">{counts[category]}</span>
        </button>
      ))}
    </div>
  )
}
