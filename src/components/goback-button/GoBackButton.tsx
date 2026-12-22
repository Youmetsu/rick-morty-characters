import {useNavigate} from 'react-router'
import classNames from 'classnames'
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
            <span className={classNames('text-bold-karla', styles.label)}>Go back</span>
        </button>
    )
}
