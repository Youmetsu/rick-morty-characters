import classNames from 'classnames'
import {EditIcon, FavoriteIcon} from '@/assets'
import {Avatar, StatusComponent} from '@/components'
import {STATUS_FILTER_VALUES} from '@/constants'
import {Status} from '@/enums/status.ts'
import type {Character} from '@/types'
import cardStyles from '../CharacterCard.module.css'
import styles from './CharacterCardView.module.css'

interface CharCardViewProps {
    character: Character
    className?: string
    onEditClick?: () => void
    onFavoriteClick?: () => void
}

export function CharacterCardView({character, className, onEditClick, onFavoriteClick}: CharCardViewProps) {
    const status = STATUS_FILTER_VALUES.find((item) => item === character.status) ?? Status.UNKNOWN

    return (
        <div className={classNames(cardStyles.commonCardContainer, styles.cardContainer, className)}>
            <Avatar
                src={character.image}
                alt={character.name}
            />

            <div className={cardStyles.info}>
                <a
                    href={`character/${character.id}`}
                    className={classNames(styles.link, 'field-underline text-bold-large text-wrapper')}
                >
                    {character.name}
                </a>

                <div className={cardStyles.infoFieldBlock}>
                    <div className='text-bold-medium'>Gender</div>
                    <div className='text-small'>{character.gender}</div>
                </div>

                <div className={cardStyles.infoFieldBlock}>
                    <div className='text-bold-medium'>Species</div>
                    <div className='text-small'>{character.species}</div>
                </div>

                <div className={cardStyles.infoFieldBlock}>
                    <div className='text-bold-medium'>Location</div>
                    <div className='text-small field-underline text-wrapper'>{character.location.name}</div>
                </div>

                <div className={cardStyles.infoFieldBlock}>
                    <div className='text-bold-medium'>Status</div>
                    <div className={styles.statusBlock}>
                        <div className='text-small field-bordered'>{character.status}</div>
                        <StatusComponent
                            status={status}
                            className={styles.statusIndicator}
                        />
                    </div>
                </div>
            </div>

            <button
                type='button'
                aria-label='Edit'
                className={styles.editButton}
                onClick={onEditClick}
            >
                <EditIcon />
            </button>
            <button
                type='button'
                aria-label='Add to favorites'
                className={styles.favoriteButton}
                onClick={onFavoriteClick}
            >
                <FavoriteIcon />
            </button>
        </div>
    )
}
