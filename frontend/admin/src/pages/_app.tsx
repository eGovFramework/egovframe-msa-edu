import React, { useEffect, useState } from 'react'
import { NextPageContext } from 'next'
import Head from 'next/head'
import { AppContext, AppProps } from 'next/app'
import { AppCacheProvider } from '@mui/material-nextjs/v16-pagesRouter'
import { Theme, ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Provider } from 'jotai'
import { SnackbarProvider } from 'notistack'

import theme from '@styles/theme'
import App from '@components/App/App'
import axios from 'axios'
import '@libs/i18n'
import { useTranslation } from 'react-i18next'
import { useLocalStorage } from '@hooks/useLocalStorage'
import { SITE_ID } from '@constants/env'
import { BASE_URL, CUSTOM_HEADER_SITE_ID_KEY } from '@constants'
import { CookiesProvider } from 'react-cookie'

import 'react-datepicker/dist/react-datepicker.css'

export type PageProps = {
  pathname?: string
  query?: NextPageContext['query']
  req?: NextPageContext['req']
}

// axios 기본 설정
axios.defaults.headers.common[CUSTOM_HEADER_SITE_ID_KEY] = SITE_ID
axios.defaults.baseURL = BASE_URL
axios.defaults.withCredentials = true

const MyApp = (props: AppProps) => {
  const { Component, pageProps } = props

  /**
   * locales
   */
  const { i18n } = useTranslation()
  const [storedValue] = useLocalStorage('locale', i18n.language)
  useEffect(() => {
    if (storedValue !== i18n.language) {
      i18n.changeLanguage(storedValue)
    }
  }, [i18n, storedValue])

  /**
   * @TODO
   * 테마 선택시 사용 (언제??)
   */
  const [selectTheme] = useState<Theme>(theme)

  return (
    // MUI(Emotion) 스타일 캐시 - SSR 시 _document 의 DocumentHeadTags 와 함께 동작
    <AppCacheProvider {...props}>
      <Provider>
        <ThemeProvider theme={selectTheme}>
          <Head>
            <link rel="icon" type="image/x-icon" href="/favicon.ico"></link>
            <meta
              name="viewport"
              content="minimum-scale=1, initial-scale=1, width=device-width"
            />
            <link
              rel="stylesheet"
              href="https://fonts.googleapis.com/icon?family=Material+Icons"
            />
          </Head>
          {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
          <CssBaseline />

          <SnackbarProvider
            maxSnack={3}
            iconVariant={{
              success: '✅ ',
              error: '✖ ',
              warning: '⚠ ',
              info: 'ℹ️ ',
            }}
            autoHideDuration={2000}
            preventDuplicate={true}
          >
            <CookiesProvider>
              <App component={Component} {...pageProps} />
            </CookiesProvider>
          </SnackbarProvider>
        </ThemeProvider>
      </Provider>
    </AppCacheProvider>
  )
}

MyApp.getInitialProps = async (context: AppContext) => {
  const { Component, ctx, router } = context
  let pageProps: PageProps = {}
  const locale = router.locale

  axios.defaults.headers.common[CUSTOM_HEADER_SITE_ID_KEY] = SITE_ID

  if (Component.getInitialProps) {
    const componentInitialProps = await Component.getInitialProps(ctx)
    if (componentInitialProps) {
      pageProps = componentInitialProps
    }
  }

  globalThis.__localeId__ = locale
  pageProps.pathname = ctx.pathname

  return { pageProps }
}

export default MyApp
