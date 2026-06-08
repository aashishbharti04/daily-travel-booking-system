import { useEffect } from 'react'

interface SeoOptions {
  title: string
  description?: string
}

const BASE_TITLE = 'Daily Travel Booking System'

/**
 * Dependency-free SEO: updates the document title and meta description per
 * route. Lighter than react-helmet and works with any React version.
 */
export function useSeo({ title, description }: SeoOptions): void {
  useEffect(() => {
    const fullTitle = title === BASE_TITLE ? title : `${title} · ${BASE_TITLE}`
    document.title = fullTitle

    if (description) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
    }
  }, [title, description])
}
