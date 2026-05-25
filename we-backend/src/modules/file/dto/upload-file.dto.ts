import { z } from 'zod'

export const uploadFileParamsDto = z.object({
    id: z.coerce.number().int().positive(),
})

export type UploadFileParamsDto = z.infer<typeof uploadFileParamsDto>
