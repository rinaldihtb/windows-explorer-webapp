import { FolderService } from '../service/folder.service'

export class FolderController {
    constructor(private readonly folderService: FolderService) {}

    async getChildren(folderId: number) {
        return await this.folderService.getFolderChildren(folderId)
    }

    async createFolder(data: { name: string; parentId: number | null }) {
        return await this.folderService.createFolder(data)
    }

    async getFolderTree() {
        return await this.folderService.getFolderTree()
    }

    async deleteFolder(id: number) {
        return await this.folderService.deleteFolder(id)
    }
}
