import {LoadingBigIcon, LoadingSmallIcon} from '@/assets'
import styles from './LoadingComponent.module.css'

interface LoadingComponentProps {
    size?: 'large' | 'small'
    text?: string
}

export function LoadingComponent({size = 'large', text}: LoadingComponentProps) {
    return (
        <div className={styles.container}>
            {size === 'large' ? (
                <LoadingBigIcon className={styles.image} />
            ) : (
                <LoadingSmallIcon className={styles.image} />
            )}
            {text && <div>{text}</div>}
        </div>
    )
}
