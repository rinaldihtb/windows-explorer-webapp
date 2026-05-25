import { z } from 'zod'

export const getFolderChildrenParamsDto = z.object({
    id: z.coerce.number().int().positive(),
})

export type GetFolderChildrenParamsDto = z.infer<
    typeof getFolderChildrenParamsDto
>
