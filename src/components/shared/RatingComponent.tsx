import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface RatingComponentProps {
  currentRating?: number | null;
  onRate: (rating: number) => Promise<void>;
  disabled?: boolean;
  readOnly?: boolean;
}

export const RatingComponent = ({ 
  currentRating = null, 
  onRate, 
  disabled = false,
  readOnly = false 
}: RatingComponentProps) => {
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRate = async (rating: number) => {
    if (readOnly || disabled || isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      await onRate(rating);
    } catch (error) {
      console.error('Rating failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayRating = hoverRating || currentRating || 0;

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={readOnly || disabled || isSubmitting}
            className={`text-2xl transition-colors ${
              readOnly || disabled || isSubmitting
                ? 'cursor-default'
                : 'cursor-pointer hover:scale-110'
            } ${
              star <= displayRating
                ? 'text-yellow-400'
                : 'text-gray-300'
            }`}
            onClick={() => handleRate(star)}
            onMouseEnter={() => !readOnly && !disabled && setHoverRating(star)}
            onMouseLeave={() => !readOnly && !disabled && setHoverRating(null)}
          >
            ★
          </button>
        ))}
      </div>
      
      {!readOnly && (
        <div className="text-sm text-gray-600">
          {currentRating ? (
            <span>Your rating: {currentRating} star{currentRating !== 1 ? 's' : ''}</span>
          ) : (
            <span>Click to rate this store</span>
          )}
          {isSubmitting && <span className="ml-2 text-blue-600">Saving...</span>}
        </div>
      )}
    </div>
  );
};
