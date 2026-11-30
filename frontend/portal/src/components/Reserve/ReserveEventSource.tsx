import { CLAIM_NAME } from '@constants/env'
import { IReserve } from '@service'
import axios from 'axios'
import React, { useEffect, useState } from 'react'

interface ReserveEventSourceProps {
  data: IReserve
  successCallback: () => void
  errorCallback: (error: any, attachmentCode: string) => void
}

const KEEPALIVE_MESSAGE = 'no news is good news'

/**
 * SSE 이벤트 블록에서 data 필드 값을 추출한다
 */
const parseEventData = (block: string) =>
  block
    .split(/\r?\n/)
    .filter(line => line.startsWith('data:'))
    .map(line => line.slice(5).replace(/^ /, ''))
    .join('\n')

const ReserveEventSource = ({
  data,
  successCallback,
  errorCallback,
}: ReserveEventSourceProps) => {
  const [isSuccess, setSuccess] = useState<string>(null)

  useEffect(() => {
    if (!data) {
      return
    }

    // EventSource 는 Authorization 헤더를 보낼 수 없어 apigateway 에서 401 이 발생하므로
    // fetch 로 토큰을 포함해 같은 origin 의 중계 API(/api/reserve-event)를 통해 SSE 를 구독한다
    const controller = new AbortController()

    const subscribe = async () => {
      try {
        const response = await fetch(
          `/api/reserve-event/${encodeURIComponent(data.reserveId)}`,
          {
            headers: {
              Accept: 'text/event-stream',
              [CLAIM_NAME]: String(axios.defaults.headers.common[CLAIM_NAME] ?? ''),
            },
            cache: 'no-store',
            signal: controller.signal,
          },
        )

        if (!response.ok || !response.body) {
          throw new Error(`HTTP ${response.status}`)
        }

        const reader = response.body
          .pipeThrough(new TextDecoderStream())
          .getReader()
        let buffer = ''

        while (true) {
          const { value, done } = await reader.read()
          if (done) {
            break
          }

          buffer += value
          const blocks = buffer.split(/\r?\n\r?\n/)
          buffer = blocks.pop()

          for (const block of blocks) {
            const payload = parseEventData(block)
            if (payload && payload !== KEEPALIVE_MESSAGE) {
              setSuccess(payload)
              controller.abort()
              return
            }
          }
        }

        throw new Error('event stream closed')
      } catch (err) {
        if (controller.signal.aborted) {
          return
        }
        console.error('EventSource failed:', err)
        // 예약은 이미 저장된 상태이므로 첨부파일은 rollback 하지 않는다
        errorCallback(
          { message: '예약 결과를 확인하지 못했습니다. 예약 내역을 확인해 주세요.' },
          null,
        )
      }
    }

    subscribe()

    return () => {
      controller.abort()
    }
  }, [data])

  useEffect(() => {
    if (isSuccess) {
      if (isSuccess === 'true') {
        successCallback()
      } else {
        errorCallback({ message: '예약에 실패했습니다.' }, data.attachmentCode)
      }
    }
  }, [isSuccess])

  return <>{isSuccess}</>
}

export default ReserveEventSource
