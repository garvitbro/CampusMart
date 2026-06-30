import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import ListingForm from '../components/listings/ListingForm';

export default function CreateListing() {
  const [loading, setLoading] = useState(false);
  const { success, error } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const { data } = await api.post('/listings', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (data.success) {
        success('Listing created successfully!');
        navigate(`/listings/${data.data.listing.id}`);
      }
    } catch (err) {
      error(err.response?.data?.error || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8 text-center animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900">Sell an Item</h1>
        <p className="mt-2 text-gray-600">Turn your unused items into cash for fellow students.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card animate-slide-up">
        <ListingForm 
          onSubmit={handleSubmit} 
          loading={loading} 
          submitLabel="Publish Listing" 
        />
      </div>
    </div>
  );
}
