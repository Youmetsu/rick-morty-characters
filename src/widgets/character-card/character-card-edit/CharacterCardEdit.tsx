import classNames from 'classnames'
import {CheckMarkIcon, CrossIcon} from '@/assets'
import {Avatar, StatusComponent} from '@/components'
import {STATUS_FILTER_VALUES} from '@/constants'
import type {Status} from '@/enums'
import type {Character} from '@/types'
import {Input, Select} from '@/ui-components'
import cardStyles from '../CharacterCard.module.css'
import styles from './CharacterCardEdit.module.css'

interface CharacterCardEditProps {
    character: Character
    className?: string
    onChange: (character: Character) => void
    onSave: () => void
    onCancel: () => void
}

export function CharacterCardEdit({character, className, onChange, onSave, onCancel}: CharacterCardEditProps) {
    const handleNameChange = (value: string): void => {
        onChange({...character, name: value})
    }

    const handleLocationChange = (value: string): void => {
        onChange({...character, location: {...character.location, name: value}})
    }

    const handleStatusSelect = (status: Status | null): void => {
        if (status) {
            onChange({...character, status})
        }
    }

    return (
        <div className={classNames(cardStyles.commonCardContainer, styles.cardContainer, className)}>
            <Avatar
                src={character.image}
                alt={character.name}
            />

            <div className={cardStyles.info}>
                <Input
                    placeholder='Enter name...'
                    value={character.name}
                    onChange={handleNameChange}
                />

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
                    <Input
                        placeholder='Enter location...'
                        className='text-small'
                        value={character.location.name}
                        onChange={handleLocationChange}
                    />
                </div>

                <div className={cardStyles.infoFieldBlock}>
                    <div className='text-bold-medium'>Status</div>
                    <Select
                        options={STATUS_FILTER_VALUES}
                        placeholder='Status'
                        renderDecoration={(option) => {
                            return <StatusComponent status={option} />
                        }}
                        className={styles.status}
                        value={character.status}
                        onSelect={handleStatusSelect}
                        size='small'
                    />
                </div>
            </div>

            <button
                type='button'
                aria-label='Save'
                className={styles.saveButton}
                onClick={onSave}
            >
                <CheckMarkIcon />
            </button>
            <button
                type='button'
                aria-label='Cancel'
                className={styles.cancelButton}
                onClick={onCancel}
            >
                <CrossIcon />
            </button>
        </div>
    )
}
