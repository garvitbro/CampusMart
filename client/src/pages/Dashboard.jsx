import { useState } from 'react';
import MyListings from '../components/dashboard/MyListings';
import MyInterests from '../components/dashboard/MyInterests';
import Stats from '../components/dashboard/Stats';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('listings');
  const { user } = useAuth();

  const tabs = [
    { id: 'listings', label: 'My Listings' },
    { id: 'interests', label: 'My Interests' },
    { id: 'stats', label: 'Stats Overview' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-2">Welcome back, {user?.name.split(' ')[0]}!</p>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-gray-200 mb-8 hide-scrollbar">
        <div className="flex gap-6 min-w-max px-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                pb-4 px-1 text-sm font-medium transition-all relative whitespace-nowrap
                ${activeTab === tab.id
                  ? 'text-primary-900'
                  : 'text-gray-500 hover:text-gray-700'
                }
              `}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary-900 rounded-t-full animate-scale-in origin-left" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === 'listings' && <MyListings />}
        {activeTab === 'interests' && <MyInterests />}
        {activeTab === 'stats' && <Stats />}
      </div>
    </div>
  );
}
