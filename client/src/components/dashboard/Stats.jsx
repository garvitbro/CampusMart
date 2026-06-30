import { useState, useEffect } from 'react';
import { HiOutlineTag, HiOutlineCheckCircle, HiOutlineUsers } from 'react-icons/hi2';
import api from '../../api/axios';

export default function Stats() {
  const [stats, setStats] = useState({
    total_listings: 0,
    total_active: 0,
    total_sold: 0,
    total_interested_buyers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/dashboard/stats');
        if (data.success) {
          setStats(data.data.stats);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-32 animate-pulse">
            <div className="w-10 h-10 bg-gray-200 rounded-full mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Listings',
      value: stats.total_listings,
      icon: <HiOutlineTag className="text-xl text-blue-600" />,
      bg: 'bg-blue-50',
    },
    {
      label: 'Active Listings',
      value: stats.total_active,
      icon: <HiOutlineTag className="text-xl text-emerald-600" />,
      bg: 'bg-emerald-50',
    },
    {
      label: 'Items Sold',
      value: stats.total_sold,
      icon: <HiOutlineCheckCircle className="text-xl text-amber-600" />,
      bg: 'bg-amber-50',
    },
    {
      label: 'Unique Buyers Interested',
      value: stats.total_interested_buyers,
      icon: <HiOutlineUsers className="text-xl text-purple-600" />,
      bg: 'bg-purple-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
          <div className={`w-12 h-12 rounded-full ${stat.bg} flex items-center justify-center shrink-0`}>
            {stat.icon}
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800 animate-count-up">{stat.value}</p>
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
