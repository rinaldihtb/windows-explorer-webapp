import { Elysia, t } from 'elysia'
import { deleteFileParamsDto } from '../dto/delete-file.dto'
import { successResponse, createdResponse } from '@/shared/utils/api-response'
import { validateDto } from '@/modules/folder/validation/folder.validation'
import { uploadFileParamsDto } from '../dto/upload-file.dto'
import { fileController } from '@/shared/container'

export const fileRoutes = new Elysia({
    prefix: '',
})
    .post(
        '/folders/:id/files',
        async ({ params, body, set }) => {
            const validatedParams = validateDto(uploadFileParamsDto, params)

            const data = await fileController.uploadFile(
                validatedParams.id,
                body.file,
            )

            set.status = 201

            return createdResponse(data)
        },

        {
            body: t.Object({
                file: t.File(),
            }),
        },
    )

    .get('/folders/:id/files', async ({ params }) => {
        const validatedParams = validateDto(uploadFileParamsDto, params)

        const data = await fileController.getFilesByFolder(validatedParams.id)

        return successResponse(data)
    })
    .delete('/files/:id', async ({ params }) => {
        const validatedParams = validateDto(deleteFileParamsDto, params)

        await fileController.deleteFile(validatedParams.id)

        return successResponse({
            message: 'File deleted successfully',
        })
    })
