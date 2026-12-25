import classNames from 'classnames'
import styles from './Avatar.module.css'

interface AvatarProps {
    src: string
    alt?: string
    className?: string
}

export function Avatar({src, alt = '', className}: AvatarProps) {
    return (
        <div className={styles.avatar}>
            <img
                src={src}
                alt={alt}
                className={classNames(styles.image, className)}
            />
        </div>
    )
}
