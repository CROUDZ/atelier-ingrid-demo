import type { MetadataRoute } from 'next';

// Une démonstration n'a rien à faire dans les moteurs de recherche : elle
// ferait doublon avec la vraie boutique et sèmerait la confusion.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      disallow: '/',
    },
  };
}
