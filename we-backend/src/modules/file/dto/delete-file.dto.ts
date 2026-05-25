import { z } from 'zod'

export const deleteFileParamsDto = z.object({
    id: z.coerce.number().int().positive(),
})

export type DeleteFileParamsDto = z.infer<typeof deleteFileParamsDto>
