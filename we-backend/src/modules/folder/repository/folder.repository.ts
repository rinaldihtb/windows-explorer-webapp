import { eq, isNull, ilike, desc, like } from 'drizzle-orm'
import { db } from '@/shared/database'
import { folders } from '@/shared/database/schema/folder.schema'

export class FolderRepository {
    async findAll() {
        return await db.select().from(folders)
    }

    async findChildren(parentId: number) {
        return await db.query.folders.findMany({
            where: eq(
                folders.parentId,
                parentId,
            ),
            orderBy: desc(
                folders.createdAt,
            ),
        })
    }

    async findById(id: number) {
        const result = await db
            .select()
            .from(folders)
            .where(eq(folders.id, id))
            .limit(1)

        return result[0] ?? null
    }

    async create(data: { name: string; parentId: number | null }) {
        const result = await db
            .insert(folders)
            .values({
                name: data.name,
                parentId: data.parentId,
            })
            .returning()

        return result[0]
    }

    async findRoot() {

        return await db.query.folders.findMany({
            where: isNull(
                folders.parentId,
            ),
            orderBy: desc(
                folders.createdAt,
            ),
        })
    }

    async delete(id: number) {
        await db.delete(folders).where(eq(folders.id, id))
    }

    async searchByName(
        query: string
    ) {

        return await db.query.folders.findMany({
            where: like(
                folders.name,
                `%${query}%`,
            ),

            orderBy: desc(
                folders.createdAt,
            )
        })
    }
}
