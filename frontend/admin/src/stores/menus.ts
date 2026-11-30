import { atom } from 'jotai'

/**
 * 사이드 메뉴 상태관리
 */
export interface ISideMenu {
  children: ISideMenu[]
  engName: string
  icon: string
  id: number
  isChecked: boolean
  korName: string
  level: number
  menuRoleId: number
  parentId: number
  roleId: string
  sortSeq: number
  urlPath: string
  expanded: boolean
  isShow: boolean
}

export const menuStateAtom = atom([] as ISideMenu[])

export const currentMenuStateAtom = atom({} as ISideMenu)

export const flatMenusSelect = atom(get => {
  const menus = get(menuStateAtom)

  let flatMenus: ISideMenu[] = []
  const getAllItems = (menu: ISideMenu) => {
    flatMenus.push(menu)
    if (menu.children) {
      return menu.children.map(i => getAllItems(i))
    }
  }

  menus.forEach(item => {
    getAllItems(item)
  })

  return flatMenus
})
