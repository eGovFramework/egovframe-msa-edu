import React from 'react'
import { List } from '@mui/material'
import { Theme } from '@mui/material/styles'
import { makeStyles } from 'tss-react/mui'
import MenuItem from './MenuItem'
import { useAtomValue } from 'jotai'
import { menuStateAtom } from '@stores'

const useStyles = makeStyles()((theme: Theme) => ({
  root: {
    listStyle: 'none',
    position: 'unset',
  },
}))

export interface IMenuProps {
  open: boolean
}

const Menu = ({ open }: IMenuProps) => {
  const { classes } = useStyles()
  const menus = useAtomValue(menuStateAtom)

  return (
    <List component="nav" className={classes.root}>
      {menus
        .filter(item => item.isShow)
        .map(item => (
          <MenuItem key={`menu-item-${item.id}`} {...item} drawerOpen={open} />
        ))}
    </List>
  )
}

export { Menu }
