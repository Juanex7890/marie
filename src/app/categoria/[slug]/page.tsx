import { Metadata } from 'next'
import { getCategories } from '@/lib/firebase/public'
import { CategoryView, categoryMetadata } from './CategoryView'

// The default (unfiltered) view is ISR. Requests carrying ?q, ?sort or ?page
// are rewritten to ./filtros (see next.config.js), which renders the same
// view dynamically, so this page never needs searchParams.
export const revalidate = 86400

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const categories = await getCategories(true)
  return categories.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  return categoryMetadata(slug)
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  return <CategoryView slug={slug} searchParams={{}} />
}
