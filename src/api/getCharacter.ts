import type {Character} from '@/types'
import {apiClient} from './client.ts'

interface GetCharacterParams {
    id: number
    signal?: AbortSignal
}

export async function getCharacter({id, signal}: GetCharacterParams): Promise<Character> {
    const response = await apiClient.get<Character>(`/character/${id}`, {signal})
    return response.data
}
