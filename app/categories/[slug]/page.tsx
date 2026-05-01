// app/categories/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategory(category.id)

  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.image

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gray-900 text-white py-16 md:py-24 overflow-hidden">
        {image && (
          <div className="absolute inset-0 opacity-30">
            <img
              src={`${image.imgix_url}?w=2000&h=600&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="mb-4 text-sm">
            <Link href="/" className="text-white/70 hover:text-white">Home</Link>
            <span className="mx-2 text-white/50">/</span>
            <Link href="/categories" className="text-white/70 hover:text-white">Categories</Link>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{name}</h1>
          {description && (
            <p className="text-lg text-white/90 max-w-2xl mx-auto">{description}</p>
          )}
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-gray-600 mb-6">
          {products.length} {products.length === 1 ? 'product' : 'products'}
        </p>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">No products in this category yet.</p>
            <Link href="/products" className="text-brand-600 hover:text-brand-700 font-medium">
              Browse all products →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}