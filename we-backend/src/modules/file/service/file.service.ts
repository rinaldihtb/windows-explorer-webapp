import path from 'path'

import { FileRepository } from '../repository/file.repository'

import { LocalStorageProvider } from '../storage/local-storage.provider'

import { FolderRepository } from '@/modules/folder/repository/folder.repository'

import { NotFoundError } from '@/shared/errors/not-found.error'

import { BadRequestError } from '@/shared/errors/bad-request.error'

export class FileService {
    constructor(
        private readonly fileRepository: FileRepository,

        private readonly folderRepository: FolderRepository,

        private readonly storageProvider: LocalStorageProvider,
    ) {}

    private readonly allowedMimeTypes = [
        'image/png',
        'image/jpeg',
        'application/pdf',
        'text/plain',
    ]

    private readonly maxFileSize = 5 * 1024 * 1024

    async uploadFile(folderId: number, file: File) {
        const folder = await this.folderRepository.findById(folderId)

        if (!folder) {
            throw new NotFoundError('Folder not found')
        }

        if (!file) {
            throw new BadRequestError('File is required')
        }

        if (!this.allowedMimeTypes.includes(file.type)) {
            throw new BadRequestError('Invalid file type')
        }

        if (file.size > this.maxFileSize) {
            throw new BadRequestError('File size exceeds limit')
        }

        const buffer = Buffer.from(await file.arrayBuffer())

        const uploadResult = await this.storageProvider.upload({
            filename: file.name,
            buffer,
        })

        return await this.fileRepository.create({
            folderId,

            filename: uploadResult.filename,

            originalName: file.name,

            mimeType: file.type,

            size: file.size,

            storagePath: uploadResult.storagePath,
        })
    }

    async getFilesByFolder(folderId: number) {
        return await this.fileRepository.findByFolderId(folderId)
    }

    async deleteFile(id: number) {
        const file = await this.fileRepository.findById(id)

        if (!file) {
            throw new NotFoundError('File not found')
        }

        const exists = await this.storageProvider.exists(file.storagePath)

        if (exists) {
            await this.storageProvider.delete(file.storagePath)
        }

        await this.fileRepository.delete(id)
    }
}
