import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
      {
        pathname: '/img/**',
      },
    ],
  },
  // Cabeceras de seguridad para toda la web.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // La web no se puede incrustar en páginas de otros sitios.
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
  // Direcciones de la web anterior (WordPress), para no perder enlaces ni posicionamiento.
  async redirects() {
    const antiguas: Record<string, string> = {
      '/oxigeno': '/libros/oxigeno',
      '/no-todo-el-mundo': '/libros/no-todo-el-mundo',
      '/los-nombres-propios': '/libros/los-nombres-propios',
      '/la-edad-ligera': '/libros/la-edad-ligera',
      '/otros-libros': '/libros#otros',
      '/articulos-y-relatos': '/textos',
      '/television': '/television-y-radio',
      '/biografia': '/sobre-mi',
    }

    // «Charlas» pasó a ser «Televisión y radio».
    antiguas['/charlas'] = '/television-y-radio'

    // Textos que la web anterior publicaba en la raíz y ahora viven en /textos.
    const textos = [
      'morir-de-literalidad',
      'el-escritor-soy-yo',
      'erase-una-vez-en-el-mundo',
      'la-agenda-de-papel',
      'segunda-mama',
      'usos-amorosos-del-siglo-xxi',
      'dicen-que-son-novios',
      'maria',
      'la-vida-deseada',
    ]

    for (const slug of textos) {
      antiguas[`/${slug}`] = `/textos/${slug}`
    }

    return Object.entries(antiguas).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }))
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
