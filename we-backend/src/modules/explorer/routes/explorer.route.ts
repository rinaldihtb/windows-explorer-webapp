import { Elysia, t } from 'elysia'
import { explorerController } from '@/shared/container'
import { successResponse } from '@/shared/utils/api-response'
import { searchQueryDto } from '../dto/pagination-query.dto'

export const explorerRoutes = new Elysia({
    prefix: '/explorer',
})
    .get(
        '/',
        async ({ query }) => {
            const data =
                await explorerController.getRootExplorerItems()
            return successResponse(data)
        },
    )
    .get(
        '/search',

        async ({ query }) => {
            const data =
                await explorerController.searchExplorerItems(
                    query.q,
                )

            return successResponse(data)
        },

        {
            query: searchQueryDto,
        },
    )
    .get('/:id', async ({ params, query, }) => {
        const data =
            await explorerController.getExplorerItems(
                Number(params.id),
            )

        return successResponse(data)
    },
    )
