import Box from '@mui/material/Box'
import React from 'react'

type Props = {}

const LoginLayout: React.FC<React.PropsWithChildren<Props>> = ({
  children,
}) => {
  return <Box>{children}</Box>
}

export default LoginLayout
