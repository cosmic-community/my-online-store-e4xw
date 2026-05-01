// app/products/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductBySlug, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const reviews = await getReviewsByProduct(product.id)

  const name = getMetafieldValue(product.metadata?.name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const price = product.metadata?.price
  const salePrice = product.metadata?.sale_price
  const sku = getMetafieldValue(product.metadata?.sku)
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const featuredImage = product.metadata?.featured_image
  const gallery = product.metadata?.gallery || []
  const category = product.metadata?.category

  const isOnSale = salePrice && price && Number(salePrice) < Number(price)
  const isInStock = inventoryStatus !== 'Out of Stock'

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (Number(r.metadata?.rating) || 0), 0) / reviews.length
      : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm">
        <Link href="/" className="text-gray-500 hover:text-gray-900">Home</Link>
        <span className="mx-2 text-gray-400">/</span>
        <Link href="/products" className="text-gray-500 hover:text-gray-900">Products</Link>
        {category && (
          <>
            <span className="mx-2 text-gray-400">/</span>
            <Link href={`/categories/${category.slug}`} className="text-gray-500 hover:text-gray-900">
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          </>
        )}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          {featuredImage && (
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={name}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {gallery.slice(0, 8).map((img, idx) => (
                <div key={idx} className="aspect-square bg-gray-100 rounded-md overflow-hidden">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${name} ${idx + 1}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover hover:opacity-80 transition-opacity cursor-pointer"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block text-sm text-brand-600 font-medium uppercase tracking-wide mb-2 hover:text-brand-700"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{name}</h1>

          {reviews.length > 0 && (
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={avgRating} />
              <span className="text-sm text-gray-600">
                {avgRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}

          <div className="flex items-baseline gap-3 mb-6">
            {isOnSale ? (
              <>
                <span className="text-3xl font-bold text-red-600">${Number(salePrice).toFixed(2)}</span>
                <span className="text-xl text-gray-400 line-through">${Number(price).toFixed(2)}</span>
                <span className="text-sm bg-red-100 text-red-700 font-semibold px-2 py-1 rounded">
                  SALE
                </span>
              </>
            ) : (
              price !== undefined && price !== null && (
                <span className="text-3xl font-bold text-gray-900">${Number(price).toFixed(2)}</span>
              )
            )}
          </div>

          <div className="mb-6">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                isInStock
                  ? inventoryStatus === 'Low Stock'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              <span className={`w-2 h-2 rounded-full mr-2 ${
                isInStock ? (inventoryStatus === 'Low Stock' ? 'bg-yellow-500' : 'bg-green-500') : 'bg-red-500'
              }`} />
              {inventoryStatus || 'In Stock'}
            </span>
          </div>

          {description && (
            <div className="prose prose-gray max-w-none mb-6">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{description}</p>
            </div>
          )}

          {sku && (
            <p className="text-sm text-gray-500 mb-6">
              <span className="font-medium">SKU:</span> {sku}
            </p>
          )}

          <button
            disabled={!isInStock}
            className={`w-full py-4 rounded-lg font-semibold transition-colors ${
              isInStock
                ? 'bg-brand-600 text-white hover:bg-brand-700'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isInStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <div className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Customer Reviews ({reviews.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct={false} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}