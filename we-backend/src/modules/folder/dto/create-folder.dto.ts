import { z } from 'zod'

export const createFolderDto = z.object({
    name: z.string().trim().min(1).max(255),

    parentId: z.number().int().positive().nullable(),
})

export type CreateFolderDto = z.infer<typeof createFolderDto>
