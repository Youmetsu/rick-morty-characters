import styles from './Avatar.module.css'

interface AvatarProps {
    src: string
    alt?: string
}

export function Avatar({src, alt = ''}: AvatarProps) {
    return (
        <div className={styles.avatar}>
            <img
                src={src}
                alt={alt}
                className={styles.image}
            />
        </div>
    )
}
