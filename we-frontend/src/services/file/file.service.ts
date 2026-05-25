import { httpClient } from '../http/http-client'

import type { ApiResponse } from '@/types/api-response'

export class FileService {
  async uploadFile(
    folderId: number,

    file: File,
  ) {
    const formData = new FormData()

    formData.append('file', file)

    return httpClient.post<ApiResponse<unknown>>(
      `/folders/${folderId}/files`,

      formData,
    )
  }

  async deleteFile(fileId: number) {
    return httpClient.delete<ApiResponse<unknown>>(`/files/${fileId}`)
  }

  async deleteFolder(folderId: number) {
    return httpClient.delete<ApiResponse<unknown>>(`/folders/${folderId}`)
  }
}

export const fileService = new FileService()
