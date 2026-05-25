import postgres from 'postgres'
import * as schema from './schema'
import { drizzle } from 'drizzle-orm/postgres-js'

const connectionString = process.env.DATABASE_URL!

const queryClient = postgres(connectionString)

export const db = drizzle(queryClient, { schema })
