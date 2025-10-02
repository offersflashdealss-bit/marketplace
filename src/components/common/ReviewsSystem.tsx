'use client';

import { useState, memo } from 'react';
import Image from 'next/image';

interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  helpful: number;
  notHelpful: number;
  photos?: string[];
}

interface ReviewSummary {
  averageRating: number;
  totalReviews: number;
  distribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

interface ReviewsSystemProps {
  productId: string;
  reviews: Review[];
  summary: ReviewSummary;
  onSubmitReview?: (review: {
    rating: number;
    title: string;
    content: string;
    photos?: File[];
  }) => void;
  onHelpfulVote?: (reviewId: string, helpful: boolean) => void;
  isAuthenticated?: boolean;
  userHasPurchased?: boolean;
}

const ReviewsSystem = memo(function ReviewsSystem({
  productId,
  reviews,
  summary,
  onSubmitReview,
  onHelpfulVote,
  isAuthenticated = false,
  userHasPurchased = false
}: ReviewsSystemProps) {
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'rating'>('recent');
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  
  // Review form state
  const [formRating, setFormRating] = useState(0);
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formPhotos, setFormPhotos] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState<string | null>(null);

  // Calculate percentage for rating distribution
  const getPercentage = (count: number): number => {
    return summary.totalReviews > 0 ? (count / summary.totalReviews) * 100 : 0;
  };

  // Filter and sort reviews
  const filteredAndSortedReviews = reviews
    .filter(review => {
      if (filterRating && review.rating !== filterRating) return false;
      if (showVerifiedOnly && !review.verified) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'helpful':
          return b.helpful - a.helpful;
        case 'rating':
          return b.rating - a.rating;
        case 'recent':
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

  // Render star rating
  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6'
    };

    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => {
          const starValue = index + 1;
          const isFullStar = rating >= starValue;
          const isHalfStar = rating >= starValue - 0.5 && rating < starValue;
          
          return (
            <div key={index} className="relative">
              <svg
                className={`${sizeClasses[size]} text-gray-200`}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {(isFullStar || isHalfStar) && (
                <svg
                  className={`${sizeClasses[size]} absolute top-0 left-0 text-yellow-400`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  style={{ 
                    clipPath: isHalfStar ? 'inset(0 50% 0 0)' : 'none'
                  }}
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  // Interactive star rating for form
  const renderInteractiveStars = (currentRating: number, onRatingChange: (rating: number) => void) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => {
          const starValue = index + 1;
          return (
            <button
              key={index}
              type="button"
              onClick={() => onRatingChange(starValue)}
              className="focus:outline-none focus:ring-2 focus:ring-gray-500 rounded"
            >
              <svg
                className={`w-6 h-6 transition-colors ${
                  starValue <= currentRating ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'
                }`}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </button>
          );
        })}
        <span className="ml-2 text-sm text-gray-600">
          {currentRating > 0 && `${currentRating} star${currentRating !== 1 ? 's' : ''}`}
        </span>
      </div>
    );
  };

  // Handle form submission
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRating || !formTitle.trim() || !formContent.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmitReview?.({
        rating: formRating,
        title: formTitle.trim(),
        content: formContent.trim(),
        photos: formPhotos
      });
      
      // Reset form
      setFormRating(0);
      setFormTitle('');
      setFormContent('');
      setFormPhotos([]);
      setShowReviewForm(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle photo upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormPhotos(prev => [...prev, ...files].slice(0, 5)); // Max 5 photos
  };

  // Remove photo
  const removePhoto = (index: number) => {
    setFormPhotos(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-12" data-testid="reviews-system">
      {/* Reviews Summary */}
      <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-2xl p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Overall Rating */}
          <div className="text-center lg:text-left">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div>
                <div className="text-6xl font-light text-gray-900 mb-3 tracking-tight">
                  {summary.averageRating.toFixed(1)}
                </div>
                <div className="mb-3">
                  {renderStars(summary.averageRating, 'lg')}
                </div>
                <div className="text-sm font-light text-gray-500 tracking-wide">
                  Based on {summary.totalReviews.toLocaleString()} review{summary.totalReviews !== 1 ? 's' : ''}
                </div>
              </div>
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-900 uppercase tracking-widest mb-6">Rating Breakdown</h3>
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-4">
                <button
                  onClick={() => setFilterRating(filterRating === rating ? null : rating)}
                  className={`flex items-center gap-3 text-sm transition-all duration-200 ${
                    filterRating === rating 
                      ? 'text-gray-900 font-medium' 
                      : 'text-gray-600 hover:text-gray-900 hover:translate-x-1'
                  }`}
                >
                  <span className="w-12 text-right font-light">{rating} star{rating !== 1 ? 's' : ''}</span>
                </button>
                <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${getPercentage(summary.distribution[rating as keyof typeof summary.distribution])}%` }}
                  />
                </div>
                <span className="text-sm text-gray-500 w-8 text-right font-light">
                  {summary.distribution[rating as keyof typeof summary.distribution]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters and Sort */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white border border-gray-100 rounded-2xl p-6">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-700 uppercase tracking-widest">Sort by:</label>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 cursor-pointer"
              >
                <option value="recent">Most Recent</option>
                <option value="helpful">Most Helpful</option>
                <option value="rating">Highest Rating</option>
              </select>
              <svg className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                checked={showVerifiedOnly}
                onChange={(e) => setShowVerifiedOnly(e.target.checked)}
                className="sr-only"
              />
              <div className={`w-4 h-4 rounded border-2 transition-all duration-200 ${showVerifiedOnly ? 'bg-gray-900 border-gray-900' : 'border-gray-300 group-hover:border-gray-400'}`}>
                {showVerifiedOnly && (
                  <svg className="w-2.5 h-2.5 text-white absolute top-0.5 left-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-sm text-gray-700 font-light">Verified purchases only</span>
          </label>

          {filterRating && (
            <button
              onClick={() => setFilterRating(null)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl text-sm hover:bg-black transition-all duration-200 font-light"
            >
              <span>{filterRating} star{filterRating !== 1 ? 's' : ''}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Write Review Button */}
        {isAuthenticated && userHasPurchased && (
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="px-6 py-3 bg-gradient-to-r from-gray-900 to-black text-white rounded-xl hover:from-black hover:to-gray-900 transition-all duration-200 text-sm font-light tracking-wide shadow-sm"
          >
            Write a Review
          </button>
        )}
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-2xl p-8 shadow-sm">
          <h3 className="text-2xl font-light text-gray-900 mb-8 tracking-tight">Share Your Experience</h3>
          <form onSubmit={handleSubmitReview} className="space-y-8">
            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4 uppercase tracking-widest">
                Overall Rating *
              </label>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                {renderInteractiveStars(formRating, setFormRating)}
              </div>
            </div>

            {/* Title */}
            <div>
              <label htmlFor="review-title" className="block text-sm font-medium text-gray-700 mb-3 uppercase tracking-widest">
                Review Title *
              </label>
              <input
                id="review-title"
                type="text"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Give your review a compelling title..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
                maxLength={100}
                required
              />
            </div>

            {/* Content */}
            <div>
              <label htmlFor="review-content" className="block text-sm font-medium text-gray-700 mb-3 uppercase tracking-widest">
                Your Review *
              </label>
              <textarea
                id="review-content"
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
                placeholder="Share your detailed experience with this product..."
                rows={5}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400 resize-none"
                maxLength={1000}
                required
              />
              <div className="text-right text-sm text-gray-400 mt-2 font-light">
                {formContent.length}/1000 characters
              </div>
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3 uppercase tracking-widest">
                Add Photos (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 bg-white hover:border-gray-300 transition-all duration-200">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="cursor-pointer flex flex-col items-center text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg className="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-base font-light mb-1">Upload product photos</span>
                  <span className="text-sm text-gray-400 font-light">Maximum 5 photos, 10MB each</span>
                </label>
              </div>

              {/* Photo Preview */}
              {formPhotos.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-4">
                  {formPhotos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <div className="w-20 h-20 bg-gray-100 rounded-xl relative overflow-hidden shadow-sm ring-1 ring-gray-100">
                        <Image
                          src={URL.createObjectURL(photo)}
                          alt={`Upload preview ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm hover:bg-red-500 transition-colors shadow-sm opacity-0 group-hover:opacity-100"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all duration-200 font-light"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!formRating || !formTitle.trim() || !formContent.trim() || isSubmitting}
                className="px-8 py-3 bg-gray-900 text-white rounded-xl hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-light tracking-wide"
              >
                {isSubmitting ? 'Publishing...' : 'Publish Review'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {filteredAndSortedReviews.length === 0 ? (
          <div className="text-center py-20 bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-2xl">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <h3 className="text-xl font-light text-gray-900 mb-3 tracking-tight">No reviews match your criteria</h3>
            <p className="text-gray-500 font-light">Try adjusting your filters to discover more customer experiences.</p>
          </div>
        ) : (
          filteredAndSortedReviews.map((review) => (
            <div key={review.id} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:border-gray-200">
              {/* Review Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center ring-2 ring-white shadow-sm">
                    {review.userAvatar ? (
                      <Image
                        src={review.userAvatar}
                        alt={review.userName}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-700 font-medium text-lg">
                        {review.userName.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-medium text-gray-900 text-base">{review.userName}</span>
                      {review.verified && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 text-xs font-medium rounded-full border border-emerald-100">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Verified Purchase
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {renderStars(review.rating, 'sm')}
                      <span className="text-sm text-gray-400 font-light">
                        {new Date(review.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Content */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3 text-lg leading-relaxed">{review.title}</h4>
                <p className="text-gray-600 leading-relaxed text-base font-light">{review.content}</p>
              </div>

              {/* Review Photos */}
              {review.photos && review.photos.length > 0 && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {review.photos.slice(0, 4).map((photo, index) => (
                      <button
                        key={index}
                        onClick={() => setLightboxImage(photo)}
                        className="w-20 h-20 relative rounded-lg border overflow-hidden hover:shadow-md transition-shadow group"
                      >
                        <Image
                          src={photo}
                          alt={`Review photo ${index + 1}`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                          </svg>
                        </div>
                      </button>
                    ))}
                    {review.photos.length > 4 && (
                      <button
                        onClick={() => setShowAllPhotos(review.id)}
                        className="w-20 h-20 relative rounded-lg border overflow-hidden bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center"
                      >
                        <div className="text-center">
                          <span className="text-sm font-medium text-gray-700">+{review.photos.length - 4}</span>
                          <p className="text-xs text-gray-500">more</p>
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Customer photo indicator */}
                  <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Customer photos
                  </div>
                </div>
              )}

              {/* Helpful Votes */}
              <div className="flex items-center gap-6 text-sm pt-4 border-t border-gray-50">
                <span className="text-gray-500 font-light">Was this review helpful?</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onHelpfulVote?.(review.id, true)}
                    className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 font-light"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span>Yes</span>
                    <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded-full">
                      {review.helpful}
                    </span>
                  </button>
                  <button
                    onClick={() => onHelpfulVote?.(review.id, false)}
                    className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 font-light"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018c.163 0 .326.02.485.06L17 4m-7 10v2a2 2 0 002 2h.095c.5 0 .905-.405.905.905 0 .714.211 1.412.608 2.006L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
                    </svg>
                    <span>No</span>
                    <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded-full">
                      {review.notHelpful}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Load More (if needed) */}
      {reviews.length > 10 && (
        <div className="text-center">
          <button className="px-8 py-3 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 font-light tracking-wide">
            Load More Reviews
          </button>
        </div>
      )}

      {/* Photo Gallery Section */}
      {reviews.some(review => review.photos && review.photos.length > 0) && (
        <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h3 className="text-2xl font-light text-gray-900 tracking-tight">Customer Photos</h3>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
            {reviews
              .filter(review => review.photos && review.photos.length > 0)
              .slice(0, 30)
              .flatMap(review => review.photos || [])
              .slice(0, 30)
              .map((photo, index) => (
                <button
                  key={index}
                  onClick={() => setLightboxImage(photo)}
                  className="aspect-square relative rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group bg-white ring-1 ring-gray-100 hover:ring-gray-200"
                >
                  <Image
                    src={photo}
                    alt={`Customer photo ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightboxImage(null)}>
          <div className="relative max-w-5xl max-h-full">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 -right-12 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative max-h-[85vh] max-w-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={lightboxImage}
                alt="Review photo"
                width={1000}
                height={750}
                className="max-h-[85vh] w-auto object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default ReviewsSystem;