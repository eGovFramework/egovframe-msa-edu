import { CUSTOM_HEADER_SITE_ID_KEY } from '@constants'
import { CLAIM_NAME, SERVER_API_URL, SITE_ID } from '@constants/env'
import { reserveService } from '@service'
import { NextApiRequest, NextApiResponse } from 'next'

export const config = {
  api: {
    bodyParser: false,
    responseLimit: false,
  },
}

/**
 * 실시간 예약 결과(SSE) 중계
 *
 * /server rewrite 프록시를 거치면 Next.js 응답 압축(gzip)으로 이벤트가 버퍼링되어 전달되지 않으므로
 * Cache-Control: no-transform 으로 압축을 끄고 apigateway 의 이벤트 스트림을 그대로 전달한다.
 */
export default async (req: NextApiRequest, res: NextApiResponse) => {
  const reserveId = req.query.reserveId as string
  const controller = new AbortController()
  res.on('close', () => controller.abort())

  const headers: Record<string, string> = {
    Accept: 'text/event-stream',
    [CUSTOM_HEADER_SITE_ID_KEY]: SITE_ID,
  }
  const authorization = req.headers[CLAIM_NAME.toLowerCase()]
  if (typeof authorization === 'string' && authorization !== '') {
    headers[CLAIM_NAME] = authorization
  }

  try {
    const upstream = await fetch(
      `${SERVER_API_URL}${reserveService.requestApiUrl}/direct/${encodeURIComponent(reserveId)}`,
      { headers, signal: controller.signal },
    )

    if (!upstream.ok || !upstream.body) {
      res.status(upstream.status).end()
      return
    }

    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    })

    for await (const chunk of upstream.body) {
      res.write(chunk)
    }
    res.end()
  } catch (error) {
    if (controller.signal.aborted) {
      return
    }
    console.error('reserve event stream error', error)
    if (!res.headersSent) {
      res.status(502)
    }
    res.end()
  }
}
