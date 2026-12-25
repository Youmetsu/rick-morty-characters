import {useEffect, useState} from 'react'
import axios from 'axios'
import {toast} from 'react-hot-toast'
import {getCharacter} from '@/api'
import type {Character} from '@/types'
import {getErrorMessage} from '@/utils'

export const useCharacter = (id: number) => {
    const isValidId = Number.isInteger(id) && id > 0
    const [character, setCharacter] = useState<Character | null>(null)
    const [isLoading, setIsLoading] = useState(isValidId)
    const [hasError, setHasError] = useState(false)
    const [isNotFound, setIsNotFound] = useState(false)

    useEffect(() => {
        if (!isValidId) {
            return
        }

        const abortController = new AbortController()

        async function fetchData() {
            setCharacter(null)
            setHasError(false)
            setIsNotFound(false)
            setIsLoading(true)
            try {
                setCharacter(await getCharacter({id, signal: abortController.signal}))
            } catch (error) {
                if (axios.isCancel(error)) {
                    return
                }

                if (axios.isAxiosError(error) && error.response?.status === 404) {
                    setIsNotFound(true)
                    return
                }

                setHasError(true)
                toast.error(getErrorMessage(error, 'Character not found.'))
            } finally {
                if (!abortController.signal.aborted) {
                    setIsLoading(false)
                }
            }
        }

        fetchData()

        return () => {
            abortController.abort()
        }
    }, [id, isValidId])

    return {character, isLoading: isValidId && isLoading, hasError, isNotFound: !isValidId || isNotFound}
}
