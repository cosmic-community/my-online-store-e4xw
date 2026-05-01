import Link from 'next/link'
import { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProductCard({ product }: { product: Product }) {
  const name = getMetafieldValue(product.metadata?.name) || product.title
  const price = product.metadata?.price
  const salePrice = product.metadata?.sale_price
  const image = product.metadata?.featured_image
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const category = product.metadata?.category

  const isOnSale = salePrice && price && Number(salePrice) < Number(price)

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-xl hover:border-gray-300 transition-all duration-300"
    >
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {image && (
          <img
            src={`${image.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={400}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {isOnSale && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            SALE
          </div>
        )}
        {inventoryStatus === 'Out of Stock' && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-900 text-sm font-bold px-3 py-1 rounded">
              Out of Stock
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        {category && (
          <p className="text-xs text-brand-600 font-medium mb-1 uppercase tracking-wide">
            {getMetafieldValue(category.metadata?.name) || category.title}
          </p>
        )}
        <h3 className="text-base font-semibold text-gray-900 line-clamp-1 mb-2 group-hover:text-brand-600 transition-colors">
          {name}
        </h3>
        <div className="flex items-baseline gap-2">
          {isOnSale ? (
            <>
              <span className="text-lg font-bold text-red-600">
                ${Number(salePrice).toFixed(2)}
              </span>
              <span className="text-sm text-gray-400 line-through">
                ${Number(price).toFixed(2)}
              </span>
            </>
          ) : (
            price !== undefined && price !== null && (
              <span className="text-lg font-bold text-gray-900">
                ${Number(price).toFixed(2)}
              </span>
            )
          )}
        </div>
      </div>
    </Link>
  )
}