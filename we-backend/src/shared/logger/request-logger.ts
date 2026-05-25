import { Elysia } from 'elysia'
import { logger } from './logger'

export const requestLogger = new Elysia()
    .onRequest(({ request, set }) => {
        const start = performance.now()

        const method = request.method
        const url = new URL(request.url)

        logger.info({
            type: 'request',
            method,
            path: url,
        })

        set.headers['x-start-time'] = start.toString()
    })
    .onAfterHandle(({ request, set }) => {
        const start = Number(set.headers['x-start-time'])

        const duration = (performance.now() - start).toFixed(2)

        const method = request.method
        const url = new URL(request.url)

        logger.info({
            type: 'response',
            method,
            path: url.pathname,
            status: set.status || 200,
            duration: `${duration}ms`,
        })
    })
    .onError(({ error, request, set }) => {
        const url = new URL(request.url)
        const message = 'message' in error ? error.message : String(error)
        const stack = 'stack' in error ? error.stack : undefined

        logger.error({
            type: 'error',
            method: request.method,
            path: url.pathname,
            status: set.status,
            message,
            stack,
        })
    })
