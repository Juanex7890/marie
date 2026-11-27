import { Metadata } from 'next'
import { CategoryView, categoryMetadata, type CategorySearchParams } from '../CategoryView'

// Filtered/paginated category view. Not linked directly: next.config.js
// rewrites /categoria/:slug?q|sort|page=... here, so the browser URL is unchanged.
interface PageProps {
  params: Promise<{
    slug: string
  }>
  searchParams: Promise<CategorySearchParams>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  return categoryMetadata(slug)
}

export default async function FilteredCategoryPage({ params, searchParams }: PageProps) {
  const { slug } = await params
  return <CategoryView slug={slug} searchParams={await searchParams} />
}
