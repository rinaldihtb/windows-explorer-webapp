import { z } from 'zod'

export const searchExplorerQueryDto = z.object({
    q: z.string().trim().min(1),
})

export type SearchExplorerQueryDto = z.infer<typeof searchExplorerQueryDto>
