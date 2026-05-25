import { Elysia } from 'elysia'
import { requestLogger } from '@/shared/logger/request-logger'
import { folderRoutes } from '@/modules/folder/routes/folder.route'
import { explorerRoutes } from '@/modules/explorer/routes/explorer.route'
import { fileRoutes } from '@/modules/file/routes/file.route'
import { ZodError } from 'zod'
import { AppError } from '@/shared/errors/app.error'
import { errorResponse } from '@/shared/utils/api-response'
import { cors } from '@elysiajs/cors'
import { allowedOrigins } from '@/shared/config/env'

export const app = new Elysia({
    prefix: '/api/v1',
})
    .use(requestLogger)
    .onError(
        ({ _, error, set }: any) => {
            if (error instanceof ZodError) {
                set.status = 400

                return errorResponse('Validation failed', error.issues)
            }

            if (error instanceof AppError) {
                set.status = error.statusCode

                return errorResponse(error.message)
            }

            set.status = 500

            return errorResponse(error.message || 'Internal server error')
        },
    )
    .get('/health', () => {
        return {
            success: true,
            message: 'Server is running',
        }
    })
    .use(
        cors({
            origin: allowedOrigins,
            credentials: true,
        }),
    )
    .use(folderRoutes)
    .use(fileRoutes)
    .use(explorerRoutes)
