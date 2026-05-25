import { eq, inArray, ilike, desc, like } from 'drizzle-orm'

import { db } from '@/shared/database'

import { files } from '@/shared/database/schema/file.schema'

export class FileRepository {
    async create(data: {
        folderId: number
        filename: string
        originalName: string
        mimeType: string
        size: number
        storagePath: string
    }) {
        const result = await db.insert(files).values(data).returning()

        return result[0]
    }

    async findByFolderId(
        folderId: number
    ) {
        return await db.query.files.findMany({
            where: eq(
                files.folderId,
                folderId,
            ),
            orderBy: desc(
                files.createdAt,
            ),
        })
    }

    async findByFolderIds(folderIds: number[]) {
        return await db
            .select()
            .from(files)
            .where(inArray(files.folderId, folderIds))
    }

    async findById(id: number) {
        const result = await db
            .select()
            .from(files)
            .where(eq(files.id, id))
            .limit(1)

        return result[0] ?? null
    }

    async delete(id: number) {
        await db.delete(files).where(eq(files.id, id))
    }

    async searchByName(query: string,
    ) {

        return await db.query.files.findMany({
            where: like(
                files.originalName,
                `%${query}%`,
            ),
            orderBy: desc(
                files.createdAt,
            ),
        })
    }
}
