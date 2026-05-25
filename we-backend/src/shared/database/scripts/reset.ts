import 'dotenv/config'

import postgres from 'postgres'

const connectionString = process.env.DATABASE_URL!

const sql = postgres(connectionString)

async function resetDatabase() {
    console.log('🗑 Resetting database...')

    await sql`
        DROP SCHEMA public CASCADE;
    `

    await sql`
        CREATE SCHEMA public;
    `

    console.log('✅ Database reset completed')
}

resetDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)

        process.exit(1)
    })
