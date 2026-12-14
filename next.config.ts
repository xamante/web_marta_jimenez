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
  // Direcciones de la web anterior (WordPress), para no perder enlaces ni posicionamiento.
  async redirects() {
    const antiguas: Record<string, string> = {
      '/oxigeno': '/libros/oxigeno',
      '/no-todo-el-mundo': '/libros/no-todo-el-mundo',
      '/los-nombres-propios': '/libros/los-nombres-propios',
      '/la-edad-ligera': '/libros/la-edad-ligera',
      '/otros-libros': '/libros#otros',
      '/articulos-y-relatos': '/textos',
      '/television': '/charlas#television',
      '/biografia': '/sobre-mi',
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
