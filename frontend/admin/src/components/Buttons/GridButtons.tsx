import { ConfirmPopover } from '@components/Confirm'
import { Button } from '@mui/material'
import Box from '@mui/material/Box'
import { Theme } from '@mui/material/styles'
import { makeStyles } from 'tss-react/mui'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

const useStyles = makeStyles()((theme: Theme) => ({
  root: {
    display: 'flex',
  },
}))

export interface IGridButtonProps {
  id: string
  handleDelete?: (id: string | number) => void
  handleUpdate?: (id: string | number) => void
}

const GridButtons: React.FC<IGridButtonProps> = ({
  id,
  handleDelete,
  handleUpdate,
}) => {
  const { classes } = useStyles()
  const { t } = useTranslation()

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)

  const onClickUpdate = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    handleUpdate(id)
  }

  const onClickDelete = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    handleDelete(id)
    setAnchorEl(null)
  }

  const handlePopover = (target: HTMLButtonElement | null) => {
    setAnchorEl(target)
  }

  return (
    <div className={classes.root}>
      {handleUpdate && (
        <Box
          sx={{
            mr: 0.5,
          }}
        >
          <Button
            variant="outlined"
            color="primary"
            size="small"
            onClick={onClickUpdate}
          >
            {t('label.button.edit')}
          </Button>
        </Box>
      )}
      {handleDelete && (
        <Box
          sx={{
            ml: 0.5,
          }}
        >
          <Button
            variant="outlined"
            color="secondary"
            size="small"
            onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
              handlePopover(event.currentTarget)
            }}
          >
            {t('label.button.delete')}
          </Button>
          <ConfirmPopover
            message={t('msg.confirm.delete')}
            anchorEl={anchorEl}
            handlePopover={handlePopover}
            handleConfirm={onClickDelete}
          />
        </Box>
      )}
    </div>
  )
}

export { GridButtons }
