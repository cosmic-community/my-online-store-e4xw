import { getAllReviews } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'

export const metadata = {
  title: 'Customer Reviews | My Online Store',
}

export default async function ReviewsPage() {
  const reviews = await getAllReviews()

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (Number(r.metadata?.rating) || 0), 0) / reviews.length
      : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Customer Reviews</h1>
        {reviews.length > 0 && (
          <div className="flex items-center justify-center gap-3">
            <StarRating rating={avgRating} size="lg" />
            <span className="text-lg text-gray-700">
              <strong>{avgRating.toFixed(1)}</strong> average from{' '}
              <strong>{reviews.length}</strong> {reviews.length === 1 ? 'review' : 'reviews'}
            </span>
          </div>
        )}
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500">No reviews yet. Be the first!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  )
}