interface Window {
  __localeId__: string
}
// 서버(Node) 측 전역 locale (globalThis.__localeId__)
// eslint-disable-next-line no-var
declare var __localeId__: string

declare module '*.png' {
  const resource: string
  export = resource
}
declare module '*.svg' {
  const resource: string
  export = resource
}
declare module '*.css' {
  const resource: any
  export = resource
}
declare module '*.pcss' {
  const resource: string
  export = resource
}
declare module '*.json' {
  const resource: any
  export = resource
}

type ValueType = string | number
