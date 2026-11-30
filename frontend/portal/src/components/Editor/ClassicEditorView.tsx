import React from 'react'
import { CKEditor } from '@ckeditor/ckeditor5-react'
import {
  Autoformat,
  BlockQuote,
  Bold,
  ClassicEditor,
  CKFinderUploadAdapter,
  Essentials,
  Heading,
  Image,
  ImageCaption,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  Indent,
  Italic,
  Link,
  List,
  MediaEmbed,
  Paragraph,
  PasteFromOffice,
  PictureEditing,
  Table,
  TableToolbar,
  TextTransformation,
} from 'ckeditor5'
import 'ckeditor5/ckeditor5.css'

export interface ClassicEditorViewProps {
  contents: string
  setContents: (data: string) => void
  readonly?: boolean
}

/**
 * CKEditor 5 Classic 편집기 (브라우저 전용)
 * 기존 @ckeditor/ckeditor5-build-classic 빌드에 포함되어 있던 플러그인 구성을 ckeditor5 패키지로 직접 구성한다.
 */
const ClassicEditorView = ({
  contents,
  setContents,
  readonly = false,
}: ClassicEditorViewProps) => {
  return (
    <CKEditor
      editor={ClassicEditor}
      data={contents}
      disabled={readonly}
      config={{
        // 오픈소스(GPL) 라이선스로 사용
        licenseKey: 'GPL',
        plugins: [
          Autoformat,
          BlockQuote,
          Bold,
          CKFinderUploadAdapter,
          Essentials,
          Heading,
          Image,
          ImageCaption,
          ImageStyle,
          ImageToolbar,
          ImageUpload,
          Indent,
          Italic,
          Link,
          List,
          MediaEmbed,
          Paragraph,
          PasteFromOffice,
          PictureEditing,
          Table,
          TableToolbar,
          TextTransformation,
        ],
        toolbar: [
          'undo',
          'redo',
          '|',
          'heading',
          '|',
          'bold',
          'italic',
          '|',
          'link',
          'uploadImage',
          'insertTable',
          'blockQuote',
          'mediaEmbed',
          '|',
          'bulletedList',
          'numberedList',
          'outdent',
          'indent',
        ],
        image: {
          toolbar: [
            'imageStyle:inline',
            'imageStyle:block',
            'imageStyle:side',
            '|',
            'toggleImageCaption',
            'imageTextAlternative',
          ],
        },
        table: {
          contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells'],
        },
        // 이미지 업로드 : Next.js API Route(/api/editor) 를 거쳐 portal-service 로 전달
        ckfinder: {
          uploadUrl: `/api/editor`,
        },
      }}
      onChange={(event, editor) => {
        setContents(editor.getData())
      }}
    />
  )
}

export default ClassicEditorView
