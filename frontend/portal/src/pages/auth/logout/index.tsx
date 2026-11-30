import { AUTH_USER_ID, CLAIM_NAME, REFRESH_TOKEN } from '@constants/env'
import axios from 'axios'
import { GetServerSideProps } from 'next'
import { useEffect } from 'react'

function Logout() {
  useEffect(() => {
    axios.defaults.headers.common[CLAIM_NAME] = ''
    axios.defaults.headers.common[AUTH_USER_ID] = ''
  }, [])

  return (
    <div>
      {/* 로그아웃은 전체 페이지 이동으로 처리한다 */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/auth/logout">Logout</a>
    </div>
  )
}

/**
 * 로그아웃 후 이동할 경로 : 사이트 내부 경로(/로 시작, // 또는 /\ 로 시작하지 않음)만 허용하고 그 외는 첫 화면(/)
 */
const getRedirectPath = (redirect: string | string[] | undefined) => {
  const path = Array.isArray(redirect) ? redirect[0] : redirect
  if (typeof path === 'string' && /^\/(?![\/\\])/.test(path)) {
    return path
  }
  return '/'
}

export const getServerSideProps: GetServerSideProps = async ({
  req,
  res,
  query,
}) => {
  const Cookies = require('cookies')
  const cookies = new Cookies(req, res)

  // Delete the cookie by not setting a value
  cookies.set(REFRESH_TOKEN)
  axios.defaults.headers.common[CLAIM_NAME] = ''
  axios.defaults.headers.common[AUTH_USER_ID] = ''

  // res.writeHead(307) 직접 응답은 클라이언트 이동(router.push)의 데이터 요청에서는 화면 이동이 되지 않으므로
  // Next.js redirect 를 사용한다. (전체 페이지 이동/클라이언트 이동 모두 첫 화면 또는 redirect 경로로 이동)
  return {
    redirect: {
      destination: getRedirectPath(query.redirect),
      permanent: false,
    },
  }
}

export default Logout
