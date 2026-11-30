import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import DatePicker from 'react-datepicker'
import { Theme } from '@mui/material/styles'
import { makeStyles } from 'tss-react/mui'
import TextField from '@mui/material/TextField'
import { Box } from '@mui/material'
import { Controller, ControllerProps } from 'react-hook-form'
import ValidationAlert from '@components/EditForm/ValidationAlert'
import { convertStringToDate, defaultlocales } from '@libs/date'
import { ControlledFieldProps } from '.'

const useStyles = makeStyles()((theme: Theme) => ({
  root: {
    display: 'flex',
    '& .react-datepicker-wrapper': {
      width: 'fit-content',
    },
    '& .react-datepicker-popper': {
      zIndex: 3,
    },
  },
  to: {
    display: 'inline-flex',
    alignItems: 'center',
    margin: theme.spacing(2),
  },
}))

/**
 * react-datepicker 에 그대로 전달되는 속성(dateFormat, minDate 등)과 필드 정보
 * (react-datepicker 9 의 DatePickerProps 는 union 타입이라 확장 대신 index signature 사용)
 */
interface CustomDataPickerProps {
  [key: string]: any
  name: any
  label: string
  contollerProps?: Omit<
    ControllerProps,
    'control' | 'name' | 'label' | 'render' | 'defaultValue'
  >
}

interface ControlledDateRangePickerProps extends ControlledFieldProps {
  startProps: CustomDataPickerProps
  endProps: CustomDataPickerProps
  required?: boolean
  format?: string
}
const ControlledDateRangePicker = (props: ControlledDateRangePickerProps) => {
  const {
    getValues,
    control,
    formState,
    startProps,
    endProps,
    required = false,
    format = 'yyyy-MM-dd',
  } = props
  const { classes } = useStyles()
  const { i18n } = useTranslation()
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)

  useEffect(() => {
    if (getValues) {
      if (getValues(startProps.name)) {
        setStartDate(convertStringToDate(getValues(startProps.name)))
      }
      if (getValues(endProps.name)) {
        setEndDate(convertStringToDate(getValues(endProps.name)))
      }
    }
  }, [props])

  return (
    <>
      <Box className={classes.root}>
        <Controller
          control={control}
          name={startProps.name}
          defaultValue={''}
          render={({ field, fieldState }) => (
            <DatePicker
              customInput={
                <TextField
                  id="outlined-basic"
                  label={startProps.label}
                  variant="outlined"
                  margin="dense"
                  required={required}
                  error={!!formState.errors[startProps.name]}
                />
              }
              selected={startDate}
              onChange={(
                date: Date,
                event: React.SyntheticEvent<any> | undefined,
              ) => {
                setStartDate(date)
                field.onChange(date)
              }}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              dateFormat={format}
              locale={defaultlocales[i18n.language]}
              {...startProps}
            />
          )}
          {...startProps.contollerProps}
        />

        <span className={classes.to}>~</span>

        <Controller
          control={control}
          name={endProps.name}
          defaultValue={''}
          render={({ field, fieldState }) => (
            <DatePicker
              customInput={
                <TextField
                  id="outlined-basic"
                  label={endProps.label}
                  variant="outlined"
                  margin="dense"
                  required={required}
                  error={!!formState.errors[endProps.name]}
                />
              }
              selected={endDate}
              onChange={(
                date: Date,
                event: React.SyntheticEvent<any> | undefined,
              ) => {
                setEndDate(date)
                field.onChange(date)
              }}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              dateFormat={format}
              locale={defaultlocales[i18n.language]}
              {...endProps}
            />
          )}
          {...endProps.contollerProps}
        />
      </Box>
      {formState.errors[startProps.name] && (
        <ValidationAlert
          fieldError={formState.errors[startProps.name]}
          label={startProps.label}
        />
      )}
      {formState.errors[endProps.name] && (
        <ValidationAlert
          fieldError={formState.errors[endProps.name]}
          label={endProps.label}
        />
      )}
    </>
  )
}

export { ControlledDateRangePicker }
