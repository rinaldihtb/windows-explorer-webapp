export type ExplorerItemType = 'folder' | 'file'

export interface IExplorerItem {
  id: number
  name: string
  type: ExplorerItemType
  createdAt: string
  updatedAt: string
}
