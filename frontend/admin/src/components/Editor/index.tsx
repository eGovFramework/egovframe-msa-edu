import Loader from '@components/Loader'
import { Theme } from '@mui/material/styles'
import { makeStyles } from 'tss-react/mui'
import dynamic from 'next/dynamic'
import React from 'react'

// CKEditor 는 브라우저 전용이므로 SSR 에서 제외하고 동적으로 불러온다.
const ClassicEditorView = dynamic(() => import('./ClassicEditorView'), {
  ssr: false,
  loading: () => <Loader />,
})

const useStyles = makeStyles()((theme: Theme) => ({
  root: {
    paddingTop: theme.spacing(1),
    '& .ck-editor__editable_inline': {
      minHeight: '200px',
    },
  },
}))

export interface IEditor {
  contents: string
  setContents: (data: string) => void
}

const Editor = (props: IEditor) => {
  const { contents, setContents } = props
  const { classes } = useStyles()

  return (
    <div className={classes.root}>
      <ClassicEditorView contents={contents} setContents={setContents} />
    </div>
  )
}

export default Editor
