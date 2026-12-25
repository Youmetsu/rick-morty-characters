import {useParams} from 'react-router'
import classNames from 'classnames'
import {Avatar, GoBackButton, LoadingComponent} from '@/components'
import {getCharacterStatus} from '@/utils'
import {useCharacter} from './useCharacter.ts'
import styles from './CharacterInfoPage.module.css'

export function CharacterInfoPage() {
    const {id} = useParams<{id: string}>()
    const {character, isLoading, hasError, isNotFound} = useCharacter(Number(id))
    const status = getCharacterStatus(character?.status)

    const infoFields = character
        ? [
              {label: 'Gender', value: character.gender},
              {label: 'Status', value: status},
              {label: 'Species', value: character.species},
              {label: 'Origin', value: character.origin.name},
              {label: 'Type', value: character.type || 'Unknown'},
              {label: 'Location', value: character.location.name},
          ]
        : []

    return (
        <div className={styles.page}>
            <GoBackButton />
            <div className={styles.container}>
                {!isLoading && character && (
                    <div className={styles.content}>
                        <Avatar
                            src={character.image}
                            alt={character.name}
                            className={styles.avatar}
                        />

                        <h1 className={styles.characterName}>{character.name}</h1>

                        <h2 className={classNames(styles.textInfo, styles.infoHeader)}>Information</h2>

                        <dl className={styles.informationContainer}>
                            {infoFields.map(({label, value}) => (
                                <div
                                    key={label}
                                    className={styles.infoFieldBlock}
                                >
                                    <dt className='text-bold-medium'>{label}</dt>
                                    <dd className={classNames(styles.textInfo, 'text-small')}>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                )}
                {!isLoading && isNotFound && (
                    <div
                        role='alert'
                        className='text-bold-karla'
                    >
                        Character not found
                    </div>
                )}
                {!isLoading && hasError && (
                    <div
                        role='alert'
                        className='text-bold-karla'
                    >
                        Something went wrong. Please try again later.
                    </div>
                )}
                {isLoading && (
                    <div role='status'>
                        <LoadingComponent />
                        <div className='text-bold-karla'>Loading character card...</div>
                    </div>
                )}
            </div>
        </div>
    )
}
