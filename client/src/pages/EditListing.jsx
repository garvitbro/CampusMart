import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import ListingForm from '../components/listings/ListingForm';
import { Skeleton } from '../components/ui/Skeleton';

export default function EditListing() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const { success, error } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const { data } = await api.get(`/listings/${id}`);
        if (data.success) {
          setListing(data.data.listing);
        }
      } catch (err) {
        error('Failed to load listing');
        navigate('/dashboard');
      } finally {
        setFetching(false);
      }
    };
    fetchListing();
  }, [id, navigate, error]);

  const handleSubmit = async (formData, { existingImages }) => {
    setLoading(true);
    try {
      // 1. Update basic info
      const { data } = await api.put(`/listings/${id}`, {
        title: formData.get('title'),
        description: formData.get('description'),
        price: formData.get('price'),
        condition: formData.get('condition'),
        category: formData.get('category'),
      });

      if (!data.success) throw new Error('Update failed');

      // 2. Handle image deletions
      const originalImageIds = listing.images.map(img => img.id);
      const keptImageIds = existingImages.map(img => img.id);
      const deletedIds = originalImageIds.filter(id => !keptImageIds.includes(id));
      
      for (const imgId of deletedIds) {
        await api.delete(`/listings/${id}/images/${imgId}`).catch(() => {});
      }

      // 3. Upload new images if any
      const newImages = formData.getAll('images');
      if (newImages.length > 0) {
        const imgForm = new FormData();
        newImages.forEach(img => imgForm.append('images', img));
        await api.post(`/listings/${id}/images`, imgForm, {
          headers: { 'Content-Type': 'multipart/form-data' },
        }).catch(err => {
          error(err.response?.data?.error || 'Some images failed to upload');
        });
      }

      success('Listing updated successfully!');
      navigate(`/listings/${id}`);
    } catch (err) {
      error(err.response?.data?.error || 'Failed to update listing');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Skeleton className="w-1/3 h-8 mb-8 mx-auto" />
        <Skeleton variant="card" className="h-[600px]" />
      </div>
    );
  }

  if (!listing) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Edit Listing</h1>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card animate-fade-in">
        <ListingForm 
          initialData={{
            ...listing,
            existingImages: listing.images || []
          }}
          onSubmit={handleSubmit} 
          loading={loading} 
          submitLabel="Save Changes" 
        />
      </div>
    </div>
  );
}
