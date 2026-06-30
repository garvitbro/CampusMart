import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HiFunnel } from 'react-icons/hi2';
import { useListings } from '../hooks/useListings';
import ListingGrid from '../components/listings/ListingGrid';
import ListingFilters from '../components/listings/ListingFilters';
import Modal from '../components/ui/Modal';

export default function Browse() {
  const [searchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  const initialFilters = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
  };

  const { listings, pagination, loading, filters, updateFilters, setPage, resetFilters } = useListings(initialFilters);

  // Sync URL search param changes to hook if it changes externally
  useEffect(() => {
    const q = searchParams.get('search');
    const c = searchParams.get('category');
    if (q !== null && q !== filters.search) {
      updateFilters({ search: q });
    }
    if (c !== null && c !== filters.category) {
      updateFilters({ category: c });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {filters.search ? `Search results for "${filters.search}"` : 'All Listings'}
        </h1>
        <p className="text-gray-500 mt-2">
          {pagination.total} {pagination.total === 1 ? 'item' : 'items'} found
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          <div className="sticky top-24 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <ListingFilters 
              filters={filters} 
              updateFilters={updateFilters} 
              resetFilters={resetFilters} 
            />
          </div>
        </aside>

        {/* Mobile Filter Button */}
        <div className="lg:hidden flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4">
          <span className="text-sm font-medium text-gray-600">Filters & Sorting</span>
          <button 
            onClick={() => setIsMobileFiltersOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors"
          >
            <HiFunnel /> Filters
          </button>
        </div>

        {/* Main Content (Grid + Pagination) */}
        <main className="flex-1 min-w-0">
          <ListingGrid listings={listings} loading={loading} />

          {/* Pagination */}
          {!loading && pagination.pages > 1 && (
            <div className="flex justify-center mt-12 gap-2">
              {[...Array(pagination.pages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setPage(i + 1)}
                  className={`
                    w-10 h-10 flex items-center justify-center rounded-xl font-medium transition-all
                    ${pagination.page === i + 1
                      ? 'bg-primary-900 text-white shadow-md'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }
                  `}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Modal */}
      <Modal 
        isOpen={isMobileFiltersOpen} 
        onClose={() => setIsMobileFiltersOpen(false)}
        title="Filters"
      >
        <div className="pb-6">
          <ListingFilters 
            filters={filters} 
            updateFilters={(updates) => {
              updateFilters(updates);
              if (updates.sortBy) setIsMobileFiltersOpen(false);
            }} 
            resetFilters={() => {
              resetFilters();
              setIsMobileFiltersOpen(false);
            }} 
          />
          <button 
            onClick={() => setIsMobileFiltersOpen(false)}
            className="w-full mt-8 py-3 bg-primary-900 text-white rounded-xl font-semibold"
          >
            Apply Filters
          </button>
        </div>
      </Modal>
    </div>
  );
}
