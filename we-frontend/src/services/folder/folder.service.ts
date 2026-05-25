import { httpClient } from '../http/http-client'

import type { ApiResponse } from '@/types/api-response'

import type { FolderTreeItem } from '@/types/folder-tree-item'

export class FolderService {
  async getFolders() {
    return httpClient.get<ApiResponse<FolderTreeItem[]>>('/folders')
  }
  async createFolder(name: string, parentId: number | null) {
    return httpClient.post(
      '/folders',

      JSON.stringify({
        name,
        parentId,
      }),
      {
        'Content-Type': 'application/json',
      },
    )
  }
}

export const folderService = new FolderService()
