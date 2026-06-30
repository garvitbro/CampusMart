import { useState } from 'react';
import ImageUploader from '../ui/ImageUploader';
import { CATEGORIES, CONDITIONS } from '../../utils/helpers';

export default function ListingForm({ initialData = {}, onSubmit, loading, submitLabel = 'Create Listing' }) {
  const [form, setForm] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    price: initialData.price || '',
    condition: initialData.condition || '',
    category: initialData.category || '',
  });
  const [images, setImages] = useState(initialData.existingImages || []);
  const [newImages, setNewImages] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.price || parseFloat(form.price) < 0) errs.price = 'Valid price is required';
    if (!form.condition) errs.condition = 'Select a condition';
    if (!form.category) errs.category = 'Select a category';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('price', form.price);
    formData.append('condition', form.condition);
    formData.append('category', form.category);

    // Add new images
    newImages.forEach((img) => {
      if (img instanceof File) {
        formData.append('images', img);
      }
    });

    onSubmit(formData, { existingImages: images });
  };

  const allImages = [...images, ...newImages];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Engineering Mathematics textbook"
          className={`w-full px-4 py-3 border rounded-xl text-sm input-ring ${errors.title ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
        />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          placeholder="Describe the item — condition details, age, reason for selling..."
          className={`w-full px-4 py-3 border rounded-xl text-sm input-ring resize-none ${errors.description ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
        />
        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
      </div>

      {/* Price + Condition */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Price (₹)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₹</span>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="500"
              min="0"
              step="1"
              className={`w-full pl-8 pr-4 py-3 border rounded-xl text-sm input-ring ${errors.price ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
            />
          </div>
          {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Condition</label>
          <select
            name="condition"
            value={form.condition}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl text-sm input-ring bg-white ${errors.condition ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
          >
            <option value="">Select condition</option>
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.condition && <p className="text-red-500 text-xs mt-1">{errors.condition}</p>}
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className={`w-full px-4 py-3 border rounded-xl text-sm input-ring bg-white ${errors.category ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
        >
          <option value="">Select category</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
      </div>

      {/* Images */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Photos</label>
        <ImageUploader
          images={allImages}
          onChange={(updated) => {
            // Separate existing images from new files
            const existing = updated.filter((img) => !(img instanceof File));
            const newFiles = updated.filter((img) => img instanceof File);
            setImages(existing);
            setNewImages(newFiles);
          }}
          maxImages={4}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className={`
          w-full py-3.5 rounded-xl text-sm font-semibold transition-all
          ${loading
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-primary-900 text-white hover:bg-primary-800 shadow-md hover:shadow-lg active:scale-[0.98]'
          }
        `}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            Processing...
          </span>
        ) : submitLabel}
      </button>
    </form>
  );
}
