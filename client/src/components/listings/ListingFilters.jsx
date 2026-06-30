import { HiXMark, HiFunnel } from 'react-icons/hi2';
import { CATEGORIES, CONDITIONS, getCategoryIcon } from '../../utils/helpers';

export default function ListingFilters({ filters, updateFilters, resetFilters }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HiFunnel className="text-primary-600" />
          <h3 className="font-semibold text-gray-800">Filters</h3>
        </div>
        <button
          onClick={resetFilters}
          className="text-xs text-primary-600 hover:text-primary-800 font-medium transition-colors"
        >
          Clear all
        </button>
      </div>

      {/* Category */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Category</h4>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => updateFilters({ category: filters.category === cat ? '' : cat })}
              className={`
                text-xs px-3 py-1.5 rounded-full font-medium transition-all
                ${filters.category === cat
                  ? 'bg-primary-900 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
            >
              {getCategoryIcon(cat)} {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Condition</h4>
        <div className="flex flex-wrap gap-2">
          {CONDITIONS.map((cond) => (
            <button
              key={cond}
              onClick={() => updateFilters({ condition: filters.condition === cond ? '' : cond })}
              className={`
                text-xs px-3 py-1.5 rounded-full font-medium transition-all
                ${filters.condition === cond
                  ? 'bg-primary-900 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
            >
              {cond}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Price Range</h4>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(e) => updateFilters({ minPrice: e.target.value })}
              className="w-full pl-7 pr-3 py-2 border border-gray-200 rounded-lg text-sm input-ring"
              min="0"
            />
          </div>
          <span className="text-gray-400 text-sm">—</span>
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(e) => updateFilters({ maxPrice: e.target.value })}
              className="w-full pl-7 pr-3 py-2 border border-gray-200 rounded-lg text-sm input-ring"
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Sort By */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Sort By</h4>
        <select
          value={filters.sortBy}
          onChange={(e) => updateFilters({ sortBy: e.target.value })}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm input-ring bg-white"
        >
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
        </select>
      </div>

      {/* Active filters */}
      {(filters.category || filters.condition || filters.minPrice || filters.maxPrice) && (
        <div className="pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-2">Active filters:</p>
          <div className="flex flex-wrap gap-1.5">
            {filters.category && (
              <span className="inline-flex items-center gap-1 text-xs bg-primary-100 text-primary-700 px-2.5 py-1 rounded-full">
                {filters.category}
                <HiXMark
                  className="cursor-pointer hover:text-primary-900"
                  onClick={() => updateFilters({ category: '' })}
                />
              </span>
            )}
            {filters.condition && (
              <span className="inline-flex items-center gap-1 text-xs bg-primary-100 text-primary-700 px-2.5 py-1 rounded-full">
                {filters.condition}
                <HiXMark
                  className="cursor-pointer hover:text-primary-900"
                  onClick={() => updateFilters({ condition: '' })}
                />
              </span>
            )}
            {(filters.minPrice || filters.maxPrice) && (
              <span className="inline-flex items-center gap-1 text-xs bg-primary-100 text-primary-700 px-2.5 py-1 rounded-full">
                ₹{filters.minPrice || '0'} – ₹{filters.maxPrice || '∞'}
                <HiXMark
                  className="cursor-pointer hover:text-primary-900"
                  onClick={() => updateFilters({ minPrice: '', maxPrice: '' })}
                />
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
