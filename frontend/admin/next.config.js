const { i18n } = require('./i18n.config')

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const serverApiUrl = process.env.SERVER_API_URL || 'http://localhost:8000'
const siteId = process.env.SITE_ID || '1'
const port = process.env.PORT || '3000'

/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n,
  env: {
    SERVER_API_URL: serverApiUrl,
    PORT: port,
    PROXY_HOST: process.env.PROXY_HOST || `http://localhost:${port}`,
    ENV: process.env.ENV || '-',
    SITE_ID: siteId,
  },
  // MUI/tss-react 를 서버 번들에 포함시켜 SSR 시 Emotion(@emotion/react) 인스턴스가 하나만 로드되도록 한다
  // (CJS/ESM 이중 로드 시 AppCacheProvider 캐시를 인식하지 못해 css-/mui- 클래스명 불일치로 hydration 오류 발생)
  transpilePackages: [
    '@mui/material',
    '@mui/material-nextjs',
    '@mui/system',
    '@mui/styled-engine',
    '@mui/x-data-grid',
    '@mui/x-date-pickers',
    '@mui/x-tree-view',
    'tss-react',
  ],
  // 운영 빌드에서 브라우저용 소스맵을 노출하지 않는다 (기존 webpack devtool: hidden-source-map 설정 대체)
  productionBrowserSourceMaps: false,
  async rewrites() {
    return [
      {
        source: '/server/:path*',
        destination: `${serverApiUrl}/:path*`,
      },
    ]
  },
}

module.exports = withBundleAnalyzer(nextConfig)
