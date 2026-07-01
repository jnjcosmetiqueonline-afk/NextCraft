import { MetadataRoute } from 'next'

const baseUrl = 'https://nextcraft.agency'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '', '/about', '/services', '/services/web-development', '/services/app-development',
    '/services/ai-automation', '/services/ai-integrations', '/services/ui-ux-design', '/services/saas-development',
    '/portfolio', '/case-studies', '/technologies', '/process', '/pricing',
    '/blog', '/careers', '/faq', '/contact', '/privacy', '/terms',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  return staticPages
}