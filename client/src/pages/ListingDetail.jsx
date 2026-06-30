import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HiOutlineUser, HiOutlineBuildingOffice2, HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';
import { formatPrice, timeAgo, getConditionClass, getCategoryIcon } from '../utils/helpers';
import ImageGallery from '../components/listings/ImageGallery';
import { Skeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';

export default function ListingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { success, error } = useToast();
  
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [expressingInterest, setExpressingInterest] = useState(false);
  const [sellerContact, setSellerContact] = useState(null);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const { data } = await api.get(`/listings/${id}`);
        if (data.success) {
          setListing(data.data.listing);
          // If already expressed interest, we might want to fetch seller contact separately,
          // but for this MVP, the user can check My Interests dashboard for the contact info
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  const handleInterest = async () => {
    if (!user) {
      error('Please log in to express interest');
      return;
    }
    
    setExpressingInterest(true);
    try {
      const { data } = await api.post(`/interests/${id}`);
      if (data.success) {
        success(data.message);
        setSellerContact(data.data.seller);
        setListing(prev => ({ ...prev, has_interest: true, interest_count: prev.interest_count + 1 }));
      }
    } catch (err) {
      error(err.response?.data?.error || 'Failed to express interest');
    } finally {
      setExpressingInterest(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            <Skeleton variant="image" />
            <div className="flex gap-2">
              <Skeleton className="w-16 h-16 rounded-lg" />
              <Skeleton className="w-16 h-16 rounded-lg" />
            </div>
          </div>
          <div className="lg:w-[400px] space-y-6">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !listing) {
    return (
      <EmptyState
        icon="🔍"
        title="Listing not found"
        description="This item might have been deleted by the seller."
        action={
          <Link to="/browse" className="px-6 py-2.5 bg-primary-900 text-white rounded-xl">
            Back to Browse
          </Link>
        }
      />
    );
  }

  const isOwner = user?.id === listing.seller_id;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        
        {/* Left: Images */}
        <div className="flex-1 lg:max-w-[60%]">
          <ImageGallery images={listing.images} />
        </div>

        {/* Right: Details & CTA */}
        <div className="flex-1 flex flex-col">
          
          {/* Header Info */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5">
                {getCategoryIcon(listing.category)} {listing.category}
              </span>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getConditionClass(listing.condition)}`}>
                {listing.condition}
              </span>
              {listing.is_sold && (
                <span className="bg-gray-800 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  SOLD
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 text-balance">{listing.title}</h1>
            <p className="text-sm text-gray-500">Listed {timeAgo(listing.created_at)}</p>
          </div>

          <div className="text-4xl font-extrabold text-primary-900 mb-8">
            {formatPrice(listing.price)}
          </div>

          {/* Description Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="font-semibold text-gray-800 mb-3">Description</h3>
            <p className="text-gray-600 whitespace-pre-wrap leading-relaxed text-sm">
              {listing.description}
            </p>
          </div>

          {/* Seller Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="font-semibold text-gray-800 mb-4">Seller Information</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-primary-700 font-bold text-xl shrink-0">
                {listing.seller.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{listing.seller.name}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                  <span className="flex items-center gap-1"><HiOutlineUser /> Batch {listing.seller.batch_year}</span>
                  {listing.seller.branch && <span>{listing.seller.branch}</span>}
                </div>
              </div>
            </div>

            {/* Optional Location */}
            {listing.seller.hostel && (
              <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-2 text-sm text-gray-600">
                <HiOutlineBuildingOffice2 className="text-gray-400 text-lg" />
                Pickup from <span className="font-medium text-gray-800">{listing.seller.hostel}</span>
              </div>
            )}
          </div>

          {/* Action Area */}
          <div className="mt-auto pt-4">
            {isOwner ? (
              <div className="bg-blue-50 text-blue-800 p-4 rounded-xl border border-blue-100 flex items-center justify-between">
                <div>
                  <p className="font-medium">This is your listing</p>
                  <p className="text-sm text-blue-600 mt-0.5">{listing.interest_count} people have expressed interest</p>
                </div>
                <Link to="/dashboard" className="px-4 py-2 bg-blue-100 hover:bg-blue-200 rounded-lg text-sm font-medium transition-colors">
                  Manage
                </Link>
              </div>
            ) : listing.is_sold ? (
              <div className="w-full py-4 text-center bg-gray-100 text-gray-500 font-semibold rounded-xl border border-gray-200">
                This item is no longer available
              </div>
            ) : sellerContact ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 animate-slide-up">
                <h4 className="font-semibold text-emerald-800 mb-2 flex items-center gap-2">
                  <span className="text-xl">✅</span> Interest Sent!
                </h4>
                <p className="text-sm text-emerald-700 mb-4">
                  The seller has been notified via email. You can contact them directly:
                </p>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  {sellerContact.phone ? (
                    <p className="font-medium text-gray-800 text-lg flex items-center gap-2">
                      📞 {sellerContact.phone}
                    </p>
                  ) : (
                    <p className="text-gray-600">The seller didn't provide a phone number. They will email you back.</p>
                  )}
                </div>
              </div>
            ) : (
              <button
                onClick={handleInterest}
                disabled={expressingInterest || listing.has_interest}
                className={`
                  w-full py-4 rounded-xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-2
                  ${listing.has_interest 
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 cursor-default' 
                    : 'bg-accent-500 text-white hover:bg-accent-600 hover:shadow-lg active:scale-[0.98]'
                  }
                `}
              >
                {expressingInterest ? (
                  <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</span>
                ) : listing.has_interest ? (
                  <>✅ Interest Expressed</>
                ) : (
                  <><HiOutlineChatBubbleLeftRight className="text-xl" /> I'm Interested</>
                )}
              </button>
            )}
            
            {!isOwner && !listing.is_sold && !sellerContact && (
              <p className="text-center text-xs text-gray-400 mt-3">
                Clicking this will reveal the seller's contact details and notify them via email.
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
