import {
    integer,
    pgTable,
    serial,
    text,
    timestamp,
    index,
    type AnyPgColumn,
} from 'drizzle-orm/pg-core'

export const folders = pgTable('folders', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    parentId: integer('parent_id').references((): AnyPgColumn => folders.id, {
        onDelete: 'cascade',
    }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => [
    index('folders_parent_created_idx').on(
        table.parentId,
        table.createdAt,
    )
])
