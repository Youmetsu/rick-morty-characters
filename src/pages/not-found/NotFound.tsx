import {useNavigate} from 'react-router'
import classNames from 'classnames'
import {NotFoundImage} from '@/assets'
import styles from './NotFound.module.css'

export function NotFound() {
    const navigate = useNavigate()

    return (
        <div className={styles.container}>
            <img
                src={NotFoundImage}
                alt='404 not found'
                className={styles.image}
            />

            <button
                type='button'
                className={classNames(styles.button, styles.textButton)}
                onClick={() => navigate('/')}
            >
                Go to main page
            </button>
        </div>
    )
}
