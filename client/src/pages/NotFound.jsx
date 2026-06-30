import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-md animate-scale-in">
        <h1 className="text-9xl font-extrabold text-primary-900 mb-4 opacity-10">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Page not found</h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link 
          to="/" 
          className="inline-block px-8 py-3.5 bg-primary-900 text-white font-semibold rounded-xl hover:bg-primary-800 transition-colors shadow-md"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}
