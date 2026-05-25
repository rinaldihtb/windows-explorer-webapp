import { app } from './app'
import { logger } from '@/shared/logger/logger'

const PORT = Number(process.env.PORT) || 3000

app.listen(PORT)

logger.info(`
    🚀 Server is running
    📍 http://localhost:${PORT}
`)
