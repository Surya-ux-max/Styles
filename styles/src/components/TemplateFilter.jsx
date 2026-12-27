import { SearchIcon } from './Icons.jsx'

export function TemplateFilter({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="filter-bar">
      <div className="category-list" role="tablist" aria-label="Filter templates by category">
        {categories.map((category) => {
          const isActive = category === activeCategory
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`category-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          )
        })}
      </div>

      <label className="search-wrap" aria-label="Search templates">
        <span className="search-icon">
          <SearchIcon size={15} />
        </span>
        <input
          type="search"
          className="search-input"
          placeholder="Search templates…"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
    </div>
  )
}
