import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google'
import { GOOGLE_CLIENT_ID } from '@constants/env'
import CustomConfirm, { CustomConfirmPrpps } from '@components/CustomConfirm'

export interface ISocialButton {
  /**
   * 로그인 결과 콜백
   * 기존 react-google-login 응답과 같이 ID 토큰을 tokenId 로 전달한다. (실패 시 tokenId 없음)
   */
  handleClick?: (response: any) => void
  confirmMessage?: string
}

/**
 * Google 로그인 버튼
 * (지원이 중단된 react-google-login → Google Identity Services 기반 @react-oauth/google 로 교체)
 * Google 버튼은 직접 그릴 수 없으므로, 확인 메시지가 있는 경우 확인 후 Google 버튼을 표시한다.
 */
const GoogleLoginButton = (props: ISocialButton) => {
  const { handleClick, confirmMessage } = props
  const { t } = useTranslation()

  const [confirmed, setConfirmed] = useState<boolean>(!confirmMessage)
  const [customConfirm, setCustomConfirm] = useState<CustomConfirmPrpps>({
    open: false,
    handleConfirm: () => {},
    handleCancel: () => {},
  })

  const closeConfirm = () =>
    setCustomConfirm({
      open: false,
      handleConfirm: () => {},
      handleCancel: () => {},
    })

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      {confirmed ? (
        <GoogleLogin
          onSuccess={credentialResponse =>
            handleClick?.({ tokenId: credentialResponse.credential })
          }
          onError={() => handleClick?.({})}
          text="signin_with"
        />
      ) : (
        <a
          href="#"
          className="social google"
          onClick={event => {
            event.preventDefault()
            setCustomConfirm({
              open: true,
              contentText: confirmMessage,
              handleConfirm: () => {
                closeConfirm()
                setConfirmed(true)
              },
              handleCancel: closeConfirm,
            } as CustomConfirmPrpps)
          }}
        >
          {t('label.text.google')}
        </a>
      )}
      {customConfirm && (
        <CustomConfirm
          handleConfirm={customConfirm.handleConfirm}
          handleCancel={customConfirm.handleCancel}
          contentText={customConfirm.contentText}
          open={customConfirm.open}
        />
      )}
    </GoogleOAuthProvider>
  )
}

export { GoogleLoginButton }
