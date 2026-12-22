import axios from 'axios'

export function getErrorMessage(error: unknown, notFoundMessage = 'Object not found.'): string {
    if (axios.isAxiosError(error)) {
        if (!error.response) {
            return 'Network error. Please check your connection.'
        }

        switch (error.response.status) {
            case 404:
                return notFoundMessage
            case 429:
                return 'Too many requests. Please wait a few seconds.'
            case 500:
                return 'Server error. Please try again later.'
            default:
                return `Something went wrong (${error.response.status} ${error.message}).`
        }
    }

    return 'An unexpected error occurred.'
}
