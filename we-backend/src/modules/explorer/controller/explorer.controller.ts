import { ExplorerService } from '../service/explorer.service'

export class ExplorerController {
    constructor(private readonly explorerService: ExplorerService) { }

    async getExplorerItems(folderId: number) {
        return await this.explorerService.getExplorerItems(
            folderId,
        )
    }

    async getRootExplorerItems() {
        return await this.explorerService.getRootExplorerItems()
    }

    async searchExplorerItems(query: string) {
        return await this.explorerService.searchExplorerItems(query)
    }
}
