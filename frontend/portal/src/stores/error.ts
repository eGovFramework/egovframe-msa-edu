import { DEFAULT_ERROR_MESSAGE } from '@constants'
import { AxiosError } from 'axios'
import { atom } from 'jotai'

/**
 * Global error 상태관리
 */

interface IErrors {
  defaultMessage: string
  field: string
  rejectedValue?: string
}

export interface IErrorProps {
  open?: boolean
  error?: AxiosError<any>
  status?: number
  message?: string
  errors?: IErrors[]
}

export const errorStateAtom = atom<IErrorProps>({ error: null } as IErrorProps)

/**
 * 오류 상태 설정용 쓰기 atom (null 을 넘기면 초기화)
 */
export const errorStateSelector = atom(
  get => get(errorStateAtom),
  (_get, set, newValue: IErrorProps | null) => {
    if (newValue === null) {
      set(errorStateAtom, { error: null } as IErrorProps)
    } else {
      const error = newValue.error
      let message = error?.message || newValue.message || DEFAULT_ERROR_MESSAGE
      let errors: IErrors[] = []
      let status = newValue.status || 500
      if (error?.response) {
        message = error.response.data.message || message

        errors = error.response.data.errors
        status = error.response.status
      }

      set(errorStateAtom, {
        open: true,
        error,
        status,
        message,
        errors,
      })
    }
  },
)
