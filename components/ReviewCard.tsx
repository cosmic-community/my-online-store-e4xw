import Link from 'next/link'
import { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StarRating from './StarRating'

export default function ReviewCard({ review, showProduct = true }: { review: Review; showProduct?: boolean }) {
  const customerName = getMetafieldValue(review.metadata?.customer_name) || 'Anonymous'
  const rating = Number(review.metadata?.rating) || 0
  const title = getMetafieldValue(review.metadata?.review_title) || review.title
  const content = getMetafieldValue(review.metadata?.review_content)
  const product = review.metadata?.product

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
          <StarRating rating={rating} size="sm" />
        </div>
      </div>
      {content && (
        <p className="text-gray-700 text-sm mb-4 line-clamp-4">{content}</p>
      )}
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-gray-900">— {customerName}</span>
        {showProduct && product && (
          <Link
            href={`/products/${product.slug}`}
            className="text-brand-600 hover:text-brand-700 font-medium"
          >
            {product.title} →
          </Link>
        )}
      </div>
    </div>
  )
}