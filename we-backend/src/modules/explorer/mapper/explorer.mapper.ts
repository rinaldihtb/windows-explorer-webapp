import { type ExplorerItemDto } from '../dto/explorer-item.dto'

export class ExplorerMapper {
    static toFolderItem(folder: {
        id: number
        name: string
        createdAt: Date
        updatedAt: Date
    }): ExplorerItemDto {
        return {
            id: folder.id,
            name: folder.name,
            type: 'folder',
            createdAt: folder.createdAt,
            updatedAt: folder.updatedAt,
        }
    }

    static toFileItem(file: {
        id: number
        originalName: string
        createdAt: Date
        updatedAt: Date
    }): ExplorerItemDto {
        return {
            id: file.id,
            name: file.originalName,
            type: 'file',
            createdAt: file.createdAt,
            updatedAt: file.updatedAt,
        }
    }
}
