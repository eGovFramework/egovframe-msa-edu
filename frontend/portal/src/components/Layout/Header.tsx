import ActiveLink from '@components/ActiveLink'
import Sitemap from '@components/Sitemap'
import { DEFAULT_APP_NAME } from '@constants'
import { ASSET_PATH } from '@constants/env'
import Hidden from '@components/Hidden'
import { currentMenuStateAtom, menuStateAtom, userAtom } from '@stores'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAtomValue } from 'jotai'

const Header = () => {
  const { t, i18n } = useTranslation()
  const menus = useAtomValue(menuStateAtom)
  const currentMenu = useAtomValue(currentMenuStateAtom)

  const user = useAtomValue(userAtom)

  const [sitemapState, setSitemapState] = useState<boolean>(false)

  useEffect(() => {
    setSitemapState(false)
  }, [currentMenu])

  const handleSitemap = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setSitemapState(!sitemapState)
  }

  return (
    <>
      <header>
        <div>
          <h1>
            <Hidden smUp>
              <ActiveLink
                href="/"
                children={
                  <img
                    src={`${ASSET_PATH}/images/layout/h1_logo_mob.png`}
                    alt={DEFAULT_APP_NAME}
                  />
                }
              />
            </Hidden>
            <Hidden smDown>
              <ActiveLink
                href="/"
                children={
                  <img
                    src={`${ASSET_PATH}/images/layout/h1_logo.png`}
                    alt={DEFAULT_APP_NAME}
                  />
                }
              />
            </Hidden>
          </h1>
          <Hidden smDown>
            <nav>
              <ul>
                {menus &&
                  menus
                    .filter(item => item.isShow)
                    .map(item => (
                      <li key={`li-header-${item.id}`}>
                        <ActiveLink
                          key={`header-${item.id}`}
                          href={
                            item.children.length > 0
                              ? item.children[0].urlPath
                              : item.urlPath
                          }
                          children={
                            i18n.language === 'ko' ? item.korName : item.engName
                          }
                        />
                      </li>
                    ))}
              </ul>
            </nav>
          </Hidden>

          <div className={`sitemap ${sitemapState ? 'on' : ''}`}>
            {user ? (
              // 로그아웃은 전체 페이지 이동으로 처리한다 : 메모리의 로그인 상태(userAtom, SWR 캐시, axios 토큰 헤더)를 초기화하고 첫 화면으로 이동
              // eslint-disable-next-line @next/next/no-html-link-for-pages
              <a href="/auth/logout">{t('common.logout')}</a>
            ) : (
              <>
                <ActiveLink
                  href="/auth/login"
                  className="login"
                  children={t('common.login')}
                />
                <ActiveLink href="/auth/join" children={t('common.join')} />
              </>
            )}

            <div>
              <a href="#" className="btn" onClick={handleSitemap}>
                {t('common.sitemap')}
              </a>
              {sitemapState && <Sitemap />}
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
