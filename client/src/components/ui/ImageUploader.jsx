import { useCallback, useState, useRef } from 'react';
import { HiPhoto, HiXMark } from 'react-icons/hi2';

export default function ImageUploader({ images = [], onChange, maxImages = 4 }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = useCallback((files) => {
    const newFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    const available = maxImages - images.length;
    const toAdd = newFiles.slice(0, available);

    if (toAdd.length > 0) {
      onChange([...images, ...toAdd]);
    }
  }, [images, maxImages, onChange]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const handleRemove = useCallback((index) => {
    onChange(images.filter((_, i) => i !== index));
  }, [images, onChange]);

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        className={`
          relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-200
          ${dragOver
            ? 'border-primary-400 bg-primary-50'
            : 'border-gray-300 hover:border-primary-300 hover:bg-gray-50'
          }
          ${images.length >= maxImages ? 'opacity-50 pointer-events-none' : ''}
        `}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <HiPhoto className="mx-auto text-4xl text-gray-400 mb-2" />
        <p className="text-sm text-gray-600">
          <span className="text-primary-600 font-semibold">Click to upload</span> or drag and drop
        </p>
        <p className="text-xs text-gray-400 mt-1">
          PNG, JPG, WEBP up to 5MB · {images.length}/{maxImages} images
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Preview grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((img, index) => {
            const src = img instanceof File ? URL.createObjectURL(img) : img.image_url || img;
            return (
              <div key={index} className="relative group rounded-lg overflow-hidden aspect-square bg-gray-100">
                <img
                  src={src}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleRemove(index); }}
                  className="absolute top-1.5 right-1.5 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
                >
                  <HiXMark className="text-sm" />
                </button>
                {index === 0 && (
                  <span className="absolute bottom-1.5 left-1.5 text-[10px] bg-primary-900/80 text-white px-2 py-0.5 rounded-full">
                    Cover
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
