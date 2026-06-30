export function Skeleton({ className = '', variant = 'rect' }) {
  const baseClass = 'skeleton';
  const variants = {
    rect: 'w-full h-4',
    circle: 'w-10 h-10 rounded-full',
    card: 'w-full h-64 rounded-xl',
    text: 'w-3/4 h-3',
    image: 'w-full aspect-[4/3] rounded-xl',
    title: 'w-2/3 h-5',
    price: 'w-1/3 h-6',
    badge: 'w-16 h-5 rounded-full',
  };

  return <div className={`${baseClass} ${variants[variant] || variants.rect} ${className}`} />;
}

export function ListingCardSkeleton() {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-card">
      <Skeleton variant="image" />
      <div className="p-4 space-y-3">
        <Skeleton variant="title" />
        <Skeleton variant="text" />
        <div className="flex items-center justify-between">
          <Skeleton variant="price" />
          <Skeleton variant="badge" />
        </div>
      </div>
    </div>
  );
}

export function ListingGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ListingCardSkeleton key={i} />
      ))}
    </div>
  );
}
