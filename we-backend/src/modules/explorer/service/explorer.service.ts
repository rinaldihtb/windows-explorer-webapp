import { FolderRepository } from '@/modules/folder/repository/folder.repository'

import { FileRepository } from '@/modules/file/repository/file.repository'

import { ExplorerMapper } from '../mapper/explorer.mapper'

export class ExplorerService {
    constructor(
        private readonly folderRepository: FolderRepository,
        private readonly fileRepository: FileRepository,
    ) { }

    async getExplorerItems(
        folderId: number
    ) {
        const [folders, files] =
            await Promise.all([
                this.folderRepository.findChildren(
                    folderId,
                ),
                this.fileRepository.findByFolderId(
                    folderId,
                ),
            ])

        const folderItems =
            folders.map((folder) =>
                ExplorerMapper.toFolderItem(
                    folder,
                ),
            )

        const fileItems = files.map(
            (file) =>
                ExplorerMapper.toFileItem(
                    file,
                ),
        )

        const items = [
            ...folderItems,
            ...fileItems,
        ].sort(
            (a, b) =>
                new Date(
                    b.createdAt,
                ).getTime() -
                new Date(
                    a.createdAt,
                ).getTime(),
        )

        return {
            items,
        }
    }

    async getRootExplorerItems() {
        const rootFolders = await this.folderRepository.findRoot()

        const items = rootFolders.map(
            (folder) => ExplorerMapper.toFolderItem(
                folder,
            ),
        )

        return {
            items
        }
    }

    async searchExplorerItems(
        query: string,
    ) {
        const [folders, files] =
            await Promise.all([
                this.folderRepository.searchByName(query),
                this.fileRepository.searchByName(query),
            ])

        const folderItems = folders.map((folder) => ExplorerMapper.toFolderItem(folder))
        const fileItems = files.map((file) => ExplorerMapper.toFileItem(file))
        const items = [...folderItems, ...fileItems,].sort(
            (a, b) =>
                new Date(
                    b.createdAt,
                ).getTime() -
                new Date(
                    a.createdAt,
                ).getTime(),
        )

        return {
            items,
        }
    }
}
