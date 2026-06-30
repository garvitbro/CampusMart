import { Link } from 'react-router-dom';
import { formatPrice, isHotDeal, getConditionClass, timeAgo, truncate } from '../../utils/helpers';

export default function ListingCard({ listing }) {
  const imageUrl = listing.images?.[0]?.image_url;
  const seller = listing.seller;
  const isSold = listing.is_sold;
  const hotDeal = isHotDeal(listing.price);

  return (
    <Link
      to={`/listings/${listing.id}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <span className="text-5xl opacity-50">📦</span>
          </div>
        )}

        {/* Sold overlay */}
        {isSold && (
          <div className="sold-overlay">
            <span className="bg-white/90 text-gray-800 font-bold text-sm px-4 py-2 rounded-full shadow">
              SOLD
            </span>
          </div>
        )}

        {/* Hot deal badge */}
        {hotDeal && !isSold && (
          <span className="absolute top-3 left-3 badge-hot text-xs px-2.5 py-1 rounded-full shadow-sm">
            🔥 Hot Deal
          </span>
        )}

        {/* Category pill */}
        <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 px-2.5 py-1 rounded-full">
          {listing.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-primary-900 transition-colors line-clamp-1">
          {listing.title}
        </h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {truncate(listing.description, 70)}
        </p>

        <div className="flex items-center justify-between">
          <span className="price-tag">{formatPrice(listing.price)}</span>
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${getConditionClass(listing.condition)}`}>
            {listing.condition}
          </span>
        </div>

        {/* Seller + time */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            {seller?.name?.split(' ')[0]} · Batch {seller?.batch_year}
          </span>
          <span className="text-xs text-gray-400">
            {timeAgo(listing.created_at)}
          </span>
        </div>
      </div>
    </Link>
  );
}
