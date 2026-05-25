import { ZodType } from 'zod'

export function validateDto<T>(schema: ZodType<T>, data: unknown): T {
    return schema.parse(data)
}
