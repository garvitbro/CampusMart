import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-24 h-12 flex items-center justify-center">
                <img src="/iiitd-logo.png" alt="IIITD Logo" className="w-full h-full object-contain brightness-0 invert opacity-90" />
              </div>
              <span className="text-xl font-bold text-white">CampusMart</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your campus marketplace for second-hand goods. Buy and sell among trusted fellow students.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link to="/browse" className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                Browse Items
              </Link>
              <Link to="/browse?category=Books" className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                Books
              </Link>
              <Link to="/browse?category=Electronics" className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                Electronics
              </Link>
              <Link to="/browse?category=Furniture" className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                Furniture
              </Link>
            </div>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">About</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              CampusMart is built exclusively for college students. Only verified college email addresses can register.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              © {new Date().getFullYear()} CampusMart. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
