import { loadEnvConfig } from '@next/env'
import express, { Request, Response } from 'express'
import next from 'next'
loadEnvConfig('./', process.env.NODE_ENV !== 'production')

const port = process.env.PORT || 3000
const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()

const startServer = async () => {
  try {
    await app.prepare()
    const server = express()

    // 모든 요청을 Next.js 로 전달한다. (Express 5 에서는 '*' 경로 대신 미들웨어로 처리)
    server.use((req: Request, res: Response) => {
      return handle(req, res)
    })

    server.listen(port, (err?: Error) => {
      if (err) throw err
      console.log(`> Ready on localhost:${port} - env ${process.env.NODE_ENV}`)
    })
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

startServer()
