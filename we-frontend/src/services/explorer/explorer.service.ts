import { httpClient } from '../http/http-client'
import type { ApiResponse } from '@/types/api-response'
import type { ExplorerResponse } from '@/types/explorer-response'

export class ExplorerService {
    async getRootExplorerItems() {
        return httpClient.get<
            ApiResponse<ExplorerResponse>
        >('/explorer',
        )
    }

    async getExplorerItems(
        folderId: number
    ) {
        return httpClient.get<
            ApiResponse<ExplorerResponse>
        >(
            `/explorer/${folderId}`,

        )
    }

    async searchExplorerItems(
        query: string
    ) {
        return httpClient.get<
            ApiResponse<ExplorerResponse>
        >('/explorer/search', {
            q: query,
        })
    }
}

export const explorerService = new ExplorerService()
