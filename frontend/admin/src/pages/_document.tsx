import React from 'react'
import Document, {
  DocumentContext,
  DocumentInitialProps,
  Head,
  Html,
  Main,
  NextScript,
} from 'next/document'
import {
  DocumentHeadTags,
  DocumentHeadTagsProps,
  documentGetInitialProps,
} from '@mui/material-nextjs/v16-pagesRouter'
import theme from '@styles/theme'

type MyDocumentProps = DocumentInitialProps & DocumentHeadTagsProps

export default class MyDocument extends Document<MyDocumentProps> {
  loadWindowProperty = (locale: string) => (
    <script
      dangerouslySetInnerHTML={{ __html: `window.__localeId__= "${locale}"` }}
    ></script>
  )

  render() {
    const { locale } = this.props
    return (
      <Html lang={locale}>
        <Head>
          {/* PWA primary color */}
          <meta name="theme-color" content={theme.palette.primary.main} />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"
          />
          {/* MUI(Emotion) SSR 스타일 주입 (기존 JSS ServerStyleSheets 대체) */}
          <DocumentHeadTags {...this.props} />
        </Head>
        <body>
          {this.loadWindowProperty(locale)}
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  const finalProps = await documentGetInitialProps(ctx)
  return finalProps
}
