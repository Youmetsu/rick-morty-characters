import {STATUS_FILTER_VALUES} from '@/constants'
import {Status} from '@/enums'

export function getCharacterStatus(status: string | undefined): Status {
    return STATUS_FILTER_VALUES.find((item) => item === status) ?? Status.UNKNOWN
}
