import {
    integer,
    pgTable,
    serial,
    text,
    timestamp,
    index,
    bigint,
    type AnyPgColumn,
} from 'drizzle-orm/pg-core'

import { folders } from './folder.schema'

export const files = pgTable('files', {
    id: serial('id').primaryKey(),

    folderId: integer('folder_id')
        .references((): AnyPgColumn => folders.id, {
            onDelete: 'cascade',
        })
        .notNull(),

    filename: text('filename').notNull(),

    originalName: text('original_name').notNull(),

    mimeType: text('mime_type').notNull(),

    size: bigint('size', {
        mode: 'number',
    }).notNull(),

    storagePath: text('storage_path').notNull(),

    createdAt: timestamp('created_at').defaultNow().notNull(),

    updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => [
    index('files_folder_created_idx')
        .on(
            table.folderId,
            table.createdAt,
        )
])
