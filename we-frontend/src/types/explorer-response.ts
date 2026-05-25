import type { IExplorerItem } from './explorer-item'
import type { Pagination } from './pagination'

export interface ExplorerResponse {
    items: IExplorerItem[]
    pagination: Pagination
}