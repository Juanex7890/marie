import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import * as db from './db'

// Cached reads for the public storefront. Admin pages keep importing db.ts
// directly so they always see fresh data. Admin actions call revalidateTag()
// with these tags on every change, so the daily revalidate is only a safety net.
export const CATALOG_TAG = 'catalog'
export const LINKTREE_TAG = 'linktree'

const ONE_DAY = 60 * 60 * 24
const catalog = { tags: [CATALOG_TAG], revalidate: ONE_DAY }

// unstable_cache shares results across requests and ISR regenerations;
// cache() dedupes repeated calls within one render (generateMetadata + page).
export const getCategories = cache(unstable_cache(db.getCategories, ['getCategories'], catalog))
export const getCategoryBySlug = cache(unstable_cache(db.getCategoryBySlug, ['getCategoryBySlug'], catalog))
export const getProducts = cache(unstable_cache(db.getProducts, ['getProducts'], catalog))
export const getProductBySlug = cache(unstable_cache(db.getProductBySlug, ['getProductBySlug'], catalog))
export const getLinktreeConfig = cache(
  unstable_cache(db.getLinktreeConfig, ['getLinktreeConfig'], { tags: [LINKTREE_TAG], revalidate: ONE_DAY })
)
