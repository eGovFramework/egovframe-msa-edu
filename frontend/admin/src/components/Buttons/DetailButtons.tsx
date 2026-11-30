import React, { useEffect, useState } from 'react'

import { Theme } from '@mui/material/styles'
import { makeStyles } from 'tss-react/mui'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { AlertColor } from '@mui/material/Alert'
import { useTranslation } from 'react-i18next'
import { ConfirmPopover } from '@components/Confirm'
import { useSnackbar } from 'notistack'
import { detailButtonsSnackAtom } from '@stores'
import { useAtom } from 'jotai'

const useStyles = makeStyles()((theme: Theme) => ({
  root: {
    flexGrow: 1,
  },
  container: {
    display: 'flex',
    margin: theme.spacing(1),
    justifyContent: 'center',
    '& .MuiButton-root': {
      margin: theme.spacing(1),
    },
  },
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: '#fff',
  },
}))

export interface ISnackProps {
  severity: AlertColor
  message: string
}

export interface IDetailButtonProps {
  handleList?: () => void
  handleSave?: () => void
  saveMessages?: ISnackProps
}

const DetailButtons: React.FC<IDetailButtonProps> = ({
  handleList,
  handleSave,
  saveMessages,
}) => {
  const { classes } = useStyles()
  const { t } = useTranslation()
  const { enqueueSnackbar } = useSnackbar()

  const [isSuccessSnackBar, setSuccessSnackBar] = useAtom(
    detailButtonsSnackAtom,
  )
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (isSuccessSnackBar === 'success') {
      enqueueSnackbar(saveMessages?.message || t('msg.success.save'), {
        variant: saveMessages?.severity || 'success',
      })
    }

    if (isSuccessSnackBar !== 'loading') {
      setAnchorEl(null)
    }
  }, [isSuccessSnackBar])

  useEffect(() => {
    if (anchorEl === null) {
      setSuccessSnackBar('none')
    }
  }, [anchorEl])

  const handlePopover = (target: HTMLButtonElement | null) => {
    setAnchorEl(target)
  }

  return (
    <>
      <Box className={classes.container}>
        {handleList && (
          <Button variant="contained" onClick={handleList}>
            {t('label.button.list')}
          </Button>
        )}
        {handleSave && (
          <div>
            <Button
              variant="contained"
              color="primary"
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                handlePopover(event.currentTarget)
              }}
            >
              {t('label.button.save')}
            </Button>
            <ConfirmPopover
              anchorEl={anchorEl}
              message={t('msg.confirm.save')}
              handleConfirm={handleSave}
              handlePopover={handlePopover}
            />
          </div>
        )}
      </Box>
    </>
  )
}

export { DetailButtons }
