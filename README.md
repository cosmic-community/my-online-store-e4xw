# My Online Store

![App Preview](https://imgix.cosmicjs.com/72b51860-45a4-11f1-a3ff-65bbafb72c6d-autopilot-photo-1505740420928-5e560c06d30e-1777670802655.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive e-commerce storefront built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🛍️ Product catalog with detailed product pages
- 🏷️ Category browsing
- ⭐ Customer reviews and ratings
- 🖼️ Image galleries with imgix optimization
- 📱 Fully responsive mobile-first design
- 🎨 Clean modern UI with Tailwind CSS
- 💰 Sale price support
- 📦 Inventory status indicators

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69f51a41c27d356ff500348a&clone_repository=69f51b36c27d356ff50034e5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- Node.js 18+ or [Bun](https://bun.sh)
- A Cosmic account and bucket

### Installation

```bash
bun install
```

Set up your environment variables (already configured automatically).

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

Fetching products with category data:

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

Fetching reviews for a product:

```typescript
const { objects: reviews } = await cosmic.objects
  .find({ type: 'reviews', 'metadata.product': productId })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with your Cosmic bucket and uses the following object types:

- **products**: Store inventory with pricing, images, and category
- **categories**: Product organization
- **reviews**: Customer reviews tied to products

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel**: Push to GitHub and import to [Vercel](https://vercel.com)
- **Netlify**: Connect your repo to [Netlify](https://netlify.com)

Set environment variables on your hosting platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->