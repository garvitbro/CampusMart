import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineEye, HiOutlinePencilSquare, HiOutlineTrash, HiOutlineCheckCircle } from 'react-icons/hi2';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { formatPrice, timeAgo, truncate } from '../../utils/helpers';
import { ListingGridSkeleton } from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';
import Modal from '../ui/Modal';

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ open: false, listingId: null });
  const { success, error } = useToast();

  const fetchMyListings = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/dashboard/listings');
      if (data.success) {
        setListings(data.data.listings);
      }
    } catch (err) {
      error('Failed to fetch your listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyListings();
  }, []);

  const handleMarkSold = async (id) => {
    try {
      const { data } = await api.patch(`/listings/${id}/sold`);
      if (data.success) {
        success(data.message);
        setListings(listings.map(l => l.id === id ? { ...l, is_sold: !l.is_sold } : l));
      }
    } catch (err) {
      error(err.response?.data?.error || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    try {
      const { data } = await api.delete(`/listings/${deleteModal.listingId}`);
      if (data.success) {
        success('Listing deleted successfully');
        setListings(listings.filter(l => l.id !== deleteModal.listingId));
        setDeleteModal({ open: false, listingId: null });
      }
    } catch (err) {
      error(err.response?.data?.error || 'Failed to delete listing');
    }
  };

  if (loading) return <ListingGridSkeleton count={4} />;

  if (listings.length === 0) {
    return (
      <EmptyState
        icon="📦"
        title="No listings yet"
        description="You haven't posted any items for sale."
        action={
          <Link to="/listings/new" className="px-6 py-2.5 bg-primary-900 text-white rounded-xl hover:bg-primary-800 transition-colors">
            Sell an Item
          </Link>
        }
      />
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <div key={listing.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="relative h-48 bg-gray-100">
              {listing.images?.[0] ? (
                <img src={listing.images[0].image_url} alt={listing.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl">📦</div>
              )}
              {listing.is_sold && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="bg-white text-gray-900 font-bold px-4 py-1.5 rounded-full text-sm">SOLD</span>
                </div>
              )}
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm text-xs font-semibold text-primary-700 flex items-center gap-1.5">
                <HiOutlineEye className="text-sm" /> {listing.interest_count || 0} interested
              </div>
            </div>
            
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-800 line-clamp-1 flex-1">{listing.title}</h3>
                <span className="font-bold text-primary-900 ml-3">{formatPrice(listing.price)}</span>
              </div>
              <p className="text-xs text-gray-500 mb-4">{timeAgo(listing.created_at)}</p>
              
              <div className="mt-auto pt-4 border-t border-gray-50 grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleMarkSold(listing.id)}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    listing.is_sold 
                      ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <HiOutlineCheckCircle /> {listing.is_sold ? 'Mark Available' : 'Mark Sold'}
                </button>
                <div className="flex gap-2">
                  <Link
                    to={`/listings/${listing.id}/edit`}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                  >
                    <HiOutlinePencilSquare /> Edit
                  </Link>
                  <button
                    onClick={() => setDeleteModal({ open: true, listingId: listing.id })}
                    className="w-10 flex items-center justify-center bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                    title="Delete"
                  >
                    <HiOutlineTrash />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, listingId: null })}
        title="Delete Listing"
      >
        <p className="text-gray-600 mb-6">Are you sure you want to delete this listing? This action cannot be undone.</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setDeleteModal({ open: false, listingId: null })}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </Modal>
    </>
  );
}
