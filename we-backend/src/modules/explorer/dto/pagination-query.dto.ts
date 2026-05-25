import { t } from 'elysia'

export const searchQueryDto = t.Composite([
    t.Object({
        q: t.String(),
    }),
])