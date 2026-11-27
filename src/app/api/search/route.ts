import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/lib/firebase/public'

// Lets Vercel's CDN answer repeated queries without invoking this function.
const CACHE_HEADERS = { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=86400' }

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim()

  if (!query) {
    return NextResponse.json({ results: [] }, { headers: CACHE_HEADERS })
  }

  const { products } = await getProducts({
    activeOnly: true,
    search: query,
    sort: 'latest',
    limit: 6,
  })

  return NextResponse.json({ results: products }, { headers: CACHE_HEADERS })
}
