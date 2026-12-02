/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wp.servidentalcr.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'apiwp.servidentalcr.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'secure.gravatar.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        port: '',
        pathname: '/**',
      },
    ],
    // Desactivar optimización de Vercel para evitar error 402 (límite excedido)
    // En plan Hobby, Vercel tiene límite de 1000 optimizaciones/mes
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  env: {
    WP_API_URL: 'https://wp.servidentalcr.com/wp-json/wp/v2',
    CUSTOM_API_URL: 'https://wp.servidentalcr.com/wp-json/servidental/v1'
  },
  async redirects() {
    return [
      // La antigua página /products (datos desactualizados) se eliminó.
      // Redirigir a la tienda real para no dejar enlaces rotos ni sitelinks viejos en Google.
      {
        source: '/products',
        destination: '/tienda',
        permanent: true,
      },
      {
        source: '/products/:slug*',
        destination: '/tienda',
        permanent: true,
      },
    ];
  },
  // Next 16 activa Turbopack por defecto. Como abajo definimos un webpack()
  // personalizado (regla para video .mp4/.webm), Next aborta el build si no hay
  // también un bloque turbopack. Vercel ignora el flag --webpack de los scripts
  // y corre su propio `next build`, así que la config debe vivir aquí.
  // Un turbopack vacío le indica a Next que el webpack() es intencional y el
  // build (dev con --webpack, prod en Vercel) usa webpack sin error.
  turbopack: {},
  webpack(config) {
    // Agregar regla para manejar archivos multimedia
    config.module.rules.push({
      test: /\.(mp4|webm)$/, // Extensiones soportadas
      type: 'asset/resource', // Utiliza Webpack Asset Modules
      generator: {
        filename: 'static/media/[name].[hash][ext]', // Define el nombre y ubicación del archivo exportado
      },
    });

    return config;
  },
};

module.exports = nextConfig;
