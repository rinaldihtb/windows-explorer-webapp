import { FolderRepository } from '../repository/folder.repository'
import { NotFoundError } from '@/shared/errors/not-found.error'
import { FileRepository } from '@/modules/file/repository/file.repository'
import { LocalStorageProvider } from '@/modules/file/storage/local-storage.provider'

type FolderNode = {
    id: number
    name: string
    parentId: number | null
    children: FolderNode[]
}

export class FolderService {
    constructor(
        private readonly folderRepository: FolderRepository,

        private readonly fileRepository: FileRepository,

        private readonly storageProvider: LocalStorageProvider,
    ) {}

    async getFolderTree(): Promise<FolderNode[]> {
        const folders = await this.folderRepository.findAll()

        const folderMap = new Map<number, FolderNode>()

        const roots: FolderNode[] = []

        for (const folder of folders) {
            folderMap.set(folder.id, {
                id: folder.id,
                name: folder.name,
                parentId: folder.parentId,
                children: [],
            })
        }

        for (const folder of folders) {
            const node = folderMap.get(folder.id)!

            if (folder.parentId === null) {
                roots.push(node)

                continue
            }

            const parent = folderMap.get(folder.parentId)

            if (parent) {
                parent.children.push(node)
            }
        }

        return roots
    }

    async getFolderChildren(folderId: number) {
        return await this.folderRepository.findChildren(folderId)
    }

    async createFolder(data: { name: string; parentId: number | null }) {
        if (data.parentId !== null) {
            const parentFolder = await this.folderRepository.findById(
                data.parentId,
            )

            if (!parentFolder) {
                throw new NotFoundError('Parent folder not found')
            }
        }

        return await this.folderRepository.create(data)
    }

    private async collectFolderIds(folderId: number): Promise<number[]> {
        const children = await this.folderRepository.findChildren(folderId)

        let ids = [folderId]

        for (const child of children) {
            const childIds = await this.collectFolderIds(child.id)

            ids = [...ids, ...childIds]
        }

        return ids
    }

    async deleteFolder(id: number) {
        const folder = await this.folderRepository.findById(id)

        if (!folder) {
            throw new NotFoundError('Folder not found')
        }

        const folderIds = await this.collectFolderIds(id)

        const files = await this.fileRepository.findByFolderIds(folderIds)

        for (const file of files) {
            const exists = await this.storageProvider.exists(file.storagePath)

            if (exists) {
                await this.storageProvider.delete(file.storagePath)
            }
        }

        await this.folderRepository.delete(id)
    }
}
