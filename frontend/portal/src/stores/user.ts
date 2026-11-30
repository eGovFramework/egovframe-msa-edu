import { atom } from 'jotai'
import { primitiveAtom } from './utils'

export interface IUser {
  email: string
  userId: string
  userName: string
  googleId?: string
  kakaoId?: string
  naverId?: string
  isSocialUser: boolean
  hasPassword: boolean
  verification?: any
}

export const userAtom = primitiveAtom<IUser>(null)
