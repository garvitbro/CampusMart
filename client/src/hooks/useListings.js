import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export function useListings(initialFilters = {}) {
  const [listings, setListings] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    condition: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'newest',
    page: 1,
    ...initialFilters,
  });

  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== '' && val !== null && val !== undefined) {
          params[key] = val;
        }
      });

      const { data } = await api.get('/listings', { params });
      if (data.success) {
        setListings(data.data.listings);
        setPagination(data.data.pagination);
      }
    } catch (err) {
      console.error('Failed to fetch listings:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  }, []);

  const setPage = useCallback((page) => {
    setFilters((prev) => ({ ...prev, page }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      search: '',
      category: '',
      condition: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'newest',
      page: 1,
    });
  }, []);

  return {
    listings,
    pagination,
    loading,
    filters,
    updateFilters,
    setPage,
    resetFilters,
    refetch: fetchListings,
  };
}
