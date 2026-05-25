import { FileService } from '../service/file.service'

export class FileController {
    constructor(private readonly fileService: FileService) {}

    async uploadFile(folderId: number, file: File) {
        return await this.fileService.uploadFile(folderId, file)
    }

    async getFilesByFolder(folderId: number) {
        return await this.fileService.getFilesByFolder(folderId)
    }

    async deleteFile(id: number) {
        return await this.fileService.deleteFile(id)
    }
}
