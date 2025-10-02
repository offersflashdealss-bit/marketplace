'use client';

interface RatingSummaryProps {
  averageRating: number;
  totalReviews: number;
  showDetails?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onReviewClick?: () => void;
  className?: string;
}

export default function RatingSummary({
  averageRating,
  totalReviews,
  showDetails = true,
  size = 'md',
  onReviewClick,
  className = ''
}: RatingSummaryProps) {
  const roundedRating = Math.round(averageRating * 2) / 2; // Round to nearest 0.5
  
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-3 w-3';
      case 'lg':
        return 'h-6 w-6';
      default:
        return 'h-4 w-4';
    }
  };

  const getTextSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-xs';
      case 'lg':
        return 'text-lg';
      default:
        return 'text-sm';
    }
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(roundedRating);
    const hasHalfStar = roundedRating % 1 !== 0;
    const emptyStars = 5 - Math.ceil(roundedRating);

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg
          key={`full-${i}`}
          className={`${getSizeClasses()} text-yellow-400 flex-shrink-0`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    }

    // Half star
    if (hasHalfStar) {
      stars.push(
        <div key="half" className={`${getSizeClasses()} relative flex-shrink-0`}>
          <svg
            className={`${getSizeClasses()} text-gray-300 absolute inset-0`}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <div className="overflow-hidden w-1/2">
            <svg className={`${getSizeClasses()} text-yellow-400`} fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        </div>
      );
    }

    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg
          key={`empty-${i}`}
          className={`${getSizeClasses()} text-gray-300 flex-shrink-0`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    }

    return stars;
  };

  const handleClick = () => {
    if (onReviewClick) {
      onReviewClick();
    }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Stars */}
      <div className="flex items-center gap-0.5" aria-label={`Rated ${averageRating} out of 5 stars`}>
        {renderStars()}
      </div>

      {/* Rating Details */}
      {showDetails && (
        <div className="flex items-center gap-1">
          <span className={`font-medium text-gray-900 ${getTextSizeClasses()}`}>
            {averageRating.toFixed(1)}
          </span>
          
          {totalReviews > 0 && (
            <button
              onClick={handleClick}
              className={`text-gray-600 hover:text-gray-900 hover:underline transition-colors ${getTextSizeClasses()} ${
                onReviewClick ? 'cursor-pointer' : 'cursor-default'
              }`}
              type="button"
            >
              ({totalReviews.toLocaleString()} {totalReviews === 1 ? 'review' : 'reviews'})
            </button>
          )}
        </div>
      )}
    </div>
  );
}