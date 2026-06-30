import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlinePhone, HiOutlineBuildingOffice2, HiOutlineEnvelope } from 'react-icons/hi2';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { formatPrice, timeAgo } from '../../utils/helpers';
import { ListingGridSkeleton } from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';

export default function MyInterests() {
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { error } = useToast();

  useEffect(() => {
    const fetchInterests = async () => {
      try {
        const { data } = await api.get('/interests/my');
        if (data.success) {
          setInterests(data.data.interests);
        }
      } catch (err) {
        error('Failed to fetch your interests');
      } finally {
        setLoading(false);
      }
    };
    fetchInterests();
  }, [error]);

  if (loading) return <ListingGridSkeleton count={4} />;

  if (interests.length === 0) {
    return (
      <EmptyState
        icon="💝"
        title="No interests yet"
        description="You haven't expressed interest in any items."
        action={
          <Link to="/browse" className="px-6 py-2.5 bg-primary-900 text-white rounded-xl hover:bg-primary-800 transition-colors">
            Browse Items
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {interests.map(({ listing, created_at }) => (
        <div key={listing.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow">
          {/* Listing Preview */}
          <Link to={`/listings/${listing.id}`} className="block w-full sm:w-1/3 aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
            {listing.images?.[0] ? (
              <img src={listing.images[0].image_url} alt={listing.title} className="w-full h-full object-cover hover:scale-105 transition-transform" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-3xl">📦</div>
            )}
          </Link>

          {/* Details */}
          <div className="flex-1 flex flex-col">
            <Link to={`/listings/${listing.id}`} className="hover:text-primary-900 transition-colors">
              <h3 className="font-semibold text-gray-800 line-clamp-1">{listing.title}</h3>
            </Link>
            <p className="font-bold text-primary-900 mt-1">{formatPrice(listing.price)}</p>
            
            {listing.is_sold && (
              <span className="inline-block mt-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium w-max">
                Sold
              </span>
            )}

            <div className="mt-4 pt-4 border-t border-gray-50 flex-1">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Seller Details</h4>
              <div className="space-y-2">
                <p className="text-sm text-gray-700 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">
                    {listing.seller.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="font-medium">{listing.seller.name}</span>
                  <span className="text-xs text-gray-400 ml-auto">Batch {listing.seller.batch_year}</span>
                </p>
                {listing.seller.phone && (
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <HiOutlinePhone className="text-gray-400" /> {listing.seller.phone}
                  </p>
                )}
                {listing.seller.hostel && (
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <HiOutlineBuildingOffice2 className="text-gray-400" /> {listing.seller.hostel}
                  </p>
                )}
              </div>
            </div>
            
            <p className="text-xs text-gray-400 mt-4">Interested {timeAgo(created_at)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
