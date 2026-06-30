import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
import { CATEGORIES, getCategoryIcon } from '../utils/helpers';
import { useListings } from '../hooks/useListings';
import ListingGrid from '../components/listings/ListingGrid';

export default function Home() {
  const { listings, loading } = useListings({ limit: 4, sortBy: 'newest' });

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-primary-950 overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[130%] rounded-full bg-primary-900/40 blur-3xl" />
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[100%] rounded-full bg-primary-800/30 blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-900/50 border border-primary-800 text-primary-200 text-sm font-medium mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
              Exclusive to College Students
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 animate-slide-up">
              The smartest way to <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-600">
                buy and sell
              </span> on campus.
            </h1>
            <p className="text-lg md:text-xl text-primary-200 mb-8 max-w-2xl mx-auto lg:mx-0 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              From textbooks to mini-fridges, find everything you need from graduating seniors, or sell your old stuff to juniors.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link to="/browse" className="w-full sm:w-auto px-8 py-3.5 bg-accent-500 text-white font-bold rounded-xl hover:bg-accent-600 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                Start Browsing
              </Link>
              <Link to="/listings/new" className="w-full sm:w-auto px-8 py-3.5 bg-primary-800 text-white font-bold rounded-xl hover:bg-primary-700 transition-all">
                Sell an Item
              </Link>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative z-10 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {/* Abstract hero visual */}
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-800/80 to-primary-900/80 backdrop-blur-md border border-primary-700/50 rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM0ZjQ2ZTUiIGZpbGwtb3BhY2l0eT0iMC4xNSI+PHBhdGggZD0iTTM2IDM0djIwaDJWMzRoLTJ6bS0xOCAwdi0yeDJ2MkgxOHptLTIgMHYtMmgtdjJINXptMCAydjJoMnYtMmgtMnptLTItMnYyeDJ2LTJoLTJ6bS0yLTJ2MmgtdjJINXptMTh2MmgydjIydjJINHYyaDJ2MmgydjJoMnYyaDJ2MWgydjFoMnYxaDJ2MWgydjFoMnYxaDJ2MWgyVjBIMTB2MmgtMnYyaC0ydjJoLTJ2MkgydjJoLTJ2MkgwdjIwaDFoMnYyaDJ2MmgydjJoMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
                
                {/* Floating cards */}
                <div className="absolute top-10 left-10 w-48 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 shadow-xl transform -rotate-6 animate-pulse-soft">
                  <div className="w-full h-24 bg-white/20 rounded-lg mb-3"></div>
                  <div className="w-3/4 h-3 bg-white/30 rounded mb-2"></div>
                  <div className="w-1/2 h-3 bg-white/30 rounded"></div>
                </div>
                
                <div className="absolute bottom-10 right-10 w-40 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 shadow-xl transform rotate-6 animate-pulse-soft" style={{ animationDelay: '1s' }}>
                  <div className="w-10 h-10 bg-accent-500/80 rounded-full mb-3 flex items-center justify-center text-xl">🔥</div>
                  <div className="w-full h-3 bg-white/30 rounded mb-2"></div>
                  <div className="w-2/3 h-3 bg-white/30 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Explore Categories</h2>
            <p className="mt-2 text-gray-600">Find exactly what you're looking for</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {CATEGORIES.map((cat, i) => (
              <Link 
                key={cat} 
                to={`/browse?category=${cat}`}
                className="group flex flex-col items-center p-6 bg-gray-50 rounded-2xl hover:bg-primary-50 hover:shadow-md transition-all duration-300 animate-fade-in hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{getCategoryIcon(cat)}</span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary-900 text-center">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Listings */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Fresh on Campus</h2>
              <p className="mt-2 text-gray-600">The latest items listed by your peers</p>
            </div>
            <Link to="/browse" className="hidden sm:flex items-center gap-2 text-primary-700 font-medium hover:text-primary-900 transition-colors">
              View all <HiArrowRight />
            </Link>
          </div>
          
          <ListingGrid 
            listings={listings} 
            loading={loading} 
            emptyTitle="No listings yet" 
            emptyDescription="Be the first to sell something on campus!"
          />
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/browse" className="inline-flex items-center gap-2 text-primary-700 font-medium hover:text-primary-900 transition-colors">
              View all listings <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
