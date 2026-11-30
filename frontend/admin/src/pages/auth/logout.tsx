import { ACCESS_TOKEN, AUTH_USER_ID, REFRESH_TOKEN } from '@constants/env'
import axios from 'axios'
import { GetServerSideProps } from 'next'

function Logout() {
  axios.defaults.headers.common[ACCESS_TOKEN] = ''
  axios.defaults.headers.common[AUTH_USER_ID] = ''
  return (
    <div>
      {/* 로그아웃은 전체 페이지 이동으로 처리한다 */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/auth/logout">Logout</a>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  const Cookies = require('cookies')
  const cookies = new Cookies(req, res)

  // Delete the cookie by not setting a value
  cookies.set(REFRESH_TOKEN)
  cookies.set(ACCESS_TOKEN)

  // 로그아웃 후 로그인 화면으로 바로 이동한다.
  // (/ 로 보내면 /statistics 로 이동한 뒤 토큰 갱신 실패를 거쳐서야 로그인 화면으로 이동한다)
  // res.writeHead(307) 직접 응답은 클라이언트 이동(router.push)의 데이터 요청에서는 화면 이동이 되지 않으므로 Next.js redirect 를 사용한다.
  return {
    redirect: {
      destination: '/auth/login',
      permanent: false,
    },
  }
}

export default Logout
