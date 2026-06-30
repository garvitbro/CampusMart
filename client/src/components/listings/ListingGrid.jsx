import { Link } from 'react-router-dom';
import ListingCard from './ListingCard';
import { ListingGridSkeleton } from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';

export default function ListingGrid({ listings, loading, emptyTitle, emptyDescription }) {
  if (loading) {
    return <ListingGridSkeleton count={8} />;
  }

  if (!listings || listings.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title={emptyTitle || 'No listings found'}
        description={emptyDescription || 'Try adjusting your filters or search query.'}
        action={
          <Link
            to="/browse"
            className="px-6 py-2.5 bg-primary-900 text-white text-sm font-semibold rounded-xl hover:bg-primary-800 transition-colors"
          >
            Browse All
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {listings.map((listing) => (
        <div key={listing.id} className="animate-fade-in">
          <ListingCard listing={listing} />
        </div>
      ))}
    </div>
  );
}
