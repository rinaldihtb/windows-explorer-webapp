import { Elysia } from 'elysia'
import { successResponse, createdResponse } from '@/shared/utils/api-response'
import { validateDto } from '../validation/folder.validation'
import { getFolderChildrenParamsDto } from '../dto/get-folder-children.dto'
import { createFolderDto } from '../dto/create-folder.dto'
import { folderController } from '@/shared/container'

export const folderRoutes = new Elysia({
    prefix: '/folders',
})
    .get('/:id/children', async ({ params }) => {
        const validatedParams = validateDto(getFolderChildrenParamsDto, params)

        const data = await folderController.getChildren(validatedParams.id)

        return successResponse(data)
    })

    .post('/', async ({ body, set }) => {
        const validatedBody = validateDto(createFolderDto, body)

        const data = await folderController.createFolder(validatedBody)

        set.status = 201

        return createdResponse(data)
    })

    .get('/', async () => {
        const data = await folderController.getFolderTree()

        return successResponse(data)
    })

    .delete('/:id', async ({ params }) => {
        const validatedParams = validateDto(getFolderChildrenParamsDto, params)

        await folderController.deleteFolder(validatedParams.id)

        return successResponse({
            message: 'Folder deleted successfully',
        })
    })
