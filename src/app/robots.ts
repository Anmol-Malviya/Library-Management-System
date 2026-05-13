import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  // Replace this domain with your actual deployed URL
  const baseUrl = 'https://library-management-system-teal-delta.vercel.app'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/dashboard/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
