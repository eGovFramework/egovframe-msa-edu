import React, { useCallback } from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import MenuIcon from '@mui/icons-material/Menu'
import Typography from '@mui/material/Typography'
import { Theme } from '@mui/material/styles'

import { makeStyles } from 'tss-react/mui'

import { DEFAULT_APP_NAME, DRAWER_WIDTH } from '@constants'
import Profile from './Profile'
import useUser from '@hooks/useUser'
import { useAtomValue } from 'jotai'
import { currentMenuStateAtom } from '@stores'
import { useTranslation } from 'react-i18next'

const useStyles = makeStyles()((theme: Theme) => ({
  root: {
    flexGrow: 1,
  },
  menuButton: {
    marginRight: theme.spacing(2),
  },
  title: {
    flexGrow: 1,
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  appBarShift: {
    marginLeft: DRAWER_WIDTH,
    width: `calc(100% - ${DRAWER_WIDTH}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  hide: {
    display: 'none',
  },
  toolbar: {
    paddingRight: 24, // keep right padding when drawer closed
  },
}))

export interface IHeaderProps {
  open: boolean
  onClick: () => void
}

const Header: React.FC<IHeaderProps> = ({ open, onClick }) => {
  const { classes, cx } = useStyles()
  const { user } = useUser()
  const currentMenu = useAtomValue(currentMenuStateAtom)

  const { i18n } = useTranslation()

  const getTitle = useCallback(() => {
    if (currentMenu) {
      return i18n.language === 'ko'
        ? currentMenu?.korName
        : currentMenu?.engName
    }

    return DEFAULT_APP_NAME
  }, [i18n, currentMenu])

  return (
    <AppBar
      position="fixed"
      className={cx(classes.appBar, {
        [classes.appBarShift]: open,
      })}
    >
      <Toolbar className={classes.toolbar}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={onClick}
          edge="start"
          className={cx(classes.menuButton, {
            [classes.hide]: open,
          })}
          size="large"
        >
          <MenuIcon />
        </IconButton>
        <Typography variant="h4" noWrap className={classes.title}>
          {getTitle()}
        </Typography>

        {user && <Profile id={user.userId} email={user.email} />}
      </Toolbar>
    </AppBar>
  )
}

export default Header
