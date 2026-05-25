export interface FolderTreeItem {
  id: number

  name: string

  createdAt: string

  updatedAt: string

  children: FolderTreeItem[]
}
