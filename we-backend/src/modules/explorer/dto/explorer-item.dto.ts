export type ExplorerItemType = 'folder' | 'file'

export interface ExplorerItemDto {
    id: number
    name: string
    type: ExplorerItemType
    createdAt: Date
    updatedAt: Date
}
