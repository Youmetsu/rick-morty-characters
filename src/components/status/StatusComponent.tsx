import classNames from 'classnames'
import {Status} from '@/enums'
import styles from './StatusComponent.module.css'

interface StatusComponentProps {
    status: Status
    className?: string
}

export function StatusComponent({status, className}: StatusComponentProps) {
    return (
        <div
            className={classNames(styles.status, className, {
                [styles.alive]: status === Status.ALIVE,
                [styles.dead]: status === Status.DEAD,
                [styles.unknown]: status === Status.UNKNOWN,
            })}
        />
    )
}
