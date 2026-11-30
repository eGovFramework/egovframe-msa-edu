import React, { createRef, useEffect, useState } from 'react'
import { Theme } from '@mui/material/styles'
import { makeStyles } from 'tss-react/mui'
import { ItemId, TreeItem } from './TreeModel'
import IconButton from '@mui/material/IconButton'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import ArrowRightIcon from '@mui/icons-material/ArrowRight'
import Icon from '@mui/material/Icon'
import Typography from '@mui/material/Typography'
import { useAtom } from 'jotai'
import { treeChangeNameAtom, draggableTreeSelectedAtom } from '@stores'
import TextField from '@mui/material/TextField'

// TODO jss-to-tss-react codemod: usages of this hook outside of this file will not be converted.
export const useTreeItemStyles = makeStyles()((theme: Theme) => ({
  labelRoot: {
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0.5, 0),
  },
  label: {
    display: 'flex',
    color: theme.palette.text.secondary,
  },
  selected: {
    color: '#1a73e8',
  },
  labelIcon: {
    marginRight: theme.spacing(1),
  },
  labelText: {
    fontWeight: 'inherit',
    flexGrow: 1,
    textAlign: 'initial',
  },
  bull: {
    width: '1em',
    height: '1em',
    fontSize: '1.5rem',
    marginRight: theme.spacing(1),
    paddingLeft: theme.spacing(1),
  },
}))

const getIcon = (
  item: TreeItem,
  onExpand: (itemId: ItemId) => void,
  onCollapse: (itemId: ItemId) => void,
  classes: Record<string, string>,
) => {
  if (item.children && item.children.length > 0) {
    return item.isExpanded ? (
      <IconButton
        size="small"
        onClick={() => onCollapse(item.id)}
        aria-label="collapse"
      >
        <ArrowDropDownIcon />
      </IconButton>
    ) : (
      <IconButton
        size="small"
        onClick={() => onExpand(item.id)}
        aria-label="expand"
      >
        <ArrowRightIcon />
      </IconButton>
    )
  }

  return (
    <IconButton className={classes.bull} size="small">
      &bull;
    </IconButton>
  )
}

const setLabel = (
  item: TreeItem,
  classes: Record<string, string>,
  handleClick: (event: React.MouseEvent<HTMLDivElement>) => void,
  handleKeyPress: (event: React.KeyboardEvent<HTMLDivElement>) => void,
  handleBlur: () => void,
  changed?: boolean,
  selected?: boolean,
  inputRef?: React.RefObject<HTMLInputElement>,
) => {
  if (changed) {
    return (
      <TextField
        size="small"
        id="tree-name"
        inputRef={inputRef}
        margin="dense"
        defaultValue={item.data?.name}
        onKeyDown={handleKeyPress}
        onBlur={handleBlur}
        autoFocus
      />
    )
  }

  return (
    <div
      onClick={handleClick}
      className={`${classes.label} ${selected ? classes.selected : ''}`}
    >
      <Icon fontSize="small" className={classes.labelIcon}>
        {item.data?.icon || 'folder'}
      </Icon>
      <Typography variant="body2" className={classes.labelText}>
        {item.data ? item.data.name : ''}
      </Typography>
    </div>
  )
}

export interface DraaggableTreeMenuItemProps {
  item: TreeItem
  onExpand: (itemId: ItemId) => void
  onCollapse: (itemId: ItemId) => void
  selected?: boolean
}

const DraaggableTreeMenuItem = (props: DraaggableTreeMenuItemProps) => {
  const { classes } = useTreeItemStyles()
  const { item, onExpand, onCollapse, selected } = props

  const [treeSelected, setTreeSelected] = useAtom(draggableTreeSelectedAtom)
  const [treeChangeName, setTreeChangeName] = useAtom(treeChangeNameAtom)
  const [changed, setChanged] = useState<boolean>(false)
  const nameRef = createRef<HTMLInputElement>()

  useEffect(() => {
    if (
      treeChangeName.state === 'change' &&
      item.data?.menuId === treeSelected?.menuId
    ) {
      setChanged(true)
      return
    }

    setChanged(false)
  }, [treeSelected, item, treeChangeName])

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault()
    setTreeSelected(item.data)
  }

  const handleKeyPress = e => {
    if (e.key === 'Enter') {
      setTreeChangeName({
        state: 'complete',
        id: item.data?.menuId,
        name: nameRef.current?.value,
      })
    }
  }

  const handleBlur = () => {
    setTreeChangeName({
      state: 'none',
      id: null,
      name: null,
    })
  }

  return (
    <div className={`${classes.labelRoot}`}>
      {getIcon(item, onExpand, onCollapse, classes)}
      {setLabel(
        item,
        classes,
        handleClick,
        handleKeyPress,
        handleBlur,
        changed,
        selected,
        nameRef,
      )}
    </div>
  )
}

export default DraaggableTreeMenuItem
