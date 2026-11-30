import Loader from '@components/Loader'
import dynamic from 'next/dynamic'
import React from 'react'

// CKEditor 는 브라우저 전용이므로 SSR 에서 제외하고 동적으로 불러온다.
const ClassicEditorView = dynamic(() => import('./ClassicEditorView'), {
  ssr: false,
  loading: () => <Loader />,
})

export interface IEditor {
  contents: string
  setContents?: (data: string) => void
  readonly?: boolean
}

const Editor = (props: IEditor) => {
  const { contents, setContents = () => {}, readonly = false } = props

  return (
    <div>
      <div id="editor" className={readonly ? 'editor-readonly' : ''}>
        <ClassicEditorView
          contents={contents}
          setContents={setContents}
          readonly={readonly}
        />
      </div>
    </div>
  )
}

export default Editor
