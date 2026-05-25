export function successResponse<T>(data: T) {
    return {
        success: true,
        data,
    }
}

export function createdResponse<T>(data: T) {
    return {
        success: true,
        data,
    }
}

export function errorResponse(message: string, errors?: unknown) {
    return {
        success: false,
        message,
        errors,
    }
}
