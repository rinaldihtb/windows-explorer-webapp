import { randomUUID } from 'crypto'

import { mkdir, unlink, writeFile } from 'fs/promises'

import path from 'path'

import {
    type StorageProvider,
    type UploadFileInput,
    type UploadedFileResult,
} from './storage-provider.interface'

export class LocalStorageProvider implements StorageProvider {
    private readonly uploadDir = path.resolve(process.cwd(), 'uploads')

    async upload(input: UploadFileInput): Promise<UploadedFileResult> {
        await mkdir(this.uploadDir, {
            recursive: true,
        })

        const generatedFilename = `${randomUUID()}-${input.filename}`

        const storagePath = path.join(this.uploadDir, generatedFilename)

        await writeFile(storagePath, input.buffer)

        return {
            filename: generatedFilename,
            storagePath,
        }
    }

    async delete(storagePath: string): Promise<void> {
        await unlink(storagePath)
    }

    async exists(storagePath: string): Promise<boolean> {
        try {
            await Bun.file(storagePath).exists()

            return true
        } catch {
            return false
        }
    }
}
