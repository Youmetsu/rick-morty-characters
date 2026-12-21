import {useNavigate} from 'react-router'
import {ArrowBackIcon} from '@/assets'
import styles from './GoBackButton.module.css'

export function GoBackButton() {
    const navigate = useNavigate()

    return (
        <button
            className={styles.button}
            onClick={() => navigate(-1)}
        >
            <ArrowBackIcon className={styles.arrowLeft} />
            Go back
        </button>
    )
}
