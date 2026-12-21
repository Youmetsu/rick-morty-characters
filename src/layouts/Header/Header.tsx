import classNames from 'classnames'
import {LogoIcon, SunIcon} from '@/assets'
import styles from './Header.module.css'

export function Header() {
    return (
        <header className={styles.header}>
            <LogoIcon />
            <div className={styles.settingsBlock}>
                <SunIcon className={classNames(styles.themeIcon, styles.settingsIcon)} />
                <div className={classNames(styles.languageMode, styles.settingsIcon)}>РУ</div>
            </div>
        </header>
    )
}
