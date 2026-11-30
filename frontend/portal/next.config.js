const { i18n } = require('./i18n.config')
const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')
const { loadEnvConfig } = require('@next/env')
loadEnvConfig('./', process.env.NODE_ENV !== 'production')

const port = process.env.PORT || 3000
const serverApiUrl = process.env.SERVER_API_URL || 'http://localhost:8000'
const siteId = process.env.SITE_ID || '3'
const mode = siteId === '2' ? 'lg' : siteId === '3' ? 'sm' : 'sm'
const socialLoginEnabled = process.env.SOCIAL_LOGIN_ENABLED || 'false'

module.exports = {
  i18n,
  env: {
    PORT: port,
    PROXY_HOST: process.env.PROXY_HOST || `http://localhost:${port}`,
    MODE: mode,
    SERVER_API_URL: serverApiUrl,
    SITE_ID: siteId,
    SOCIAL_LOGIN_ENABLED: socialLoginEnabled,
  },
  // MUI/tss-react 를 번들에 포함시켜 Emotion(@emotion/react) 인스턴스가 하나만 로드되도록 한다
  // (CJS/ESM 이중 로드 시 AppCacheProvider 캐시를 인식하지 못해 SSR 스타일 누락/hydration 오류 발생)
  transpilePackages: [
    '@mui/material',
    '@mui/material-nextjs',
    '@mui/system',
    '@mui/styled-engine',
    '@mui/x-data-grid',
    'tss-react',
  ],
  async rewrites() {
    return [
      {
        source: '/server/:path*',
        destination: `${serverApiUrl}/:path*`,
      },
    ]
  },
}
