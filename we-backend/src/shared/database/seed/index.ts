import 'dotenv/config'

import { initialSeed } from './initial.seed'

async function runSeed() {
    console.log('🚀 Start database seeding...')

    await initialSeed()

    console.log('✅ Database seeding completed')
}

runSeed()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)

        process.exit(1)
    })
