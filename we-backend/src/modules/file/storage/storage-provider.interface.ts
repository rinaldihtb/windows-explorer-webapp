export interface UploadFileInput {
    filename: string
    buffer: Buffer
}

export interface UploadedFileResult {
    filename: string
    storagePath: string
}

export interface StorageProvider {
    upload(input: UploadFileInput): Promise<UploadedFileResult>

    delete(storagePath: string): Promise<void>

    exists(storagePath: string): Promise<boolean>
}
