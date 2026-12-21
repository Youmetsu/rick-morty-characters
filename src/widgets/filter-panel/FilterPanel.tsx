import {SearchIcon} from '@/assets'
import {StatusComponent} from '@/components'
import {GENDER_FILTER_VALUES, SPECIES_FILTER_VALUES, STATUS_FILTER_VALUES} from '@/constants'
import type {Gender, Species, Status} from '@/enums'
import type {Filters} from '@/types'
import {Input, Select} from '@/ui-components'
import styles from './FilterPanel.module.css'

interface FilterPanelProps {
    filters: Filters
    onSetSearchName: (value: string) => void
    onSetSpecies: (value: Species | null) => void
    onSetGender: (value: Gender | null) => void
    onSetStatus: (value: Status | null) => void
}

export function FilterPanel({filters, onSetSearchName, onSetSpecies, onSetGender, onSetStatus}: FilterPanelProps) {
    return (
        <div className={styles.filters}>
            <Input
                placeholder='Filter by name...'
                classNameContainer={styles.element}
                variant='bordered'
                value={filters.searchName}
                renderDecoration={() => {
                    return <SearchIcon style={{paddingTop: 4}} />
                }}
                onChange={onSetSearchName}
            />

            <Select
                options={SPECIES_FILTER_VALUES}
                placeholder='Species'
                className={styles.element}
                value={filters.species}
                onSelect={onSetSpecies}
            />

            <Select
                options={GENDER_FILTER_VALUES}
                placeholder='Gender'
                className={styles.element}
                value={filters.gender}
                onSelect={onSetGender}
            />

            <Select
                options={STATUS_FILTER_VALUES}
                placeholder='Status'
                renderDecoration={(option) => {
                    return <StatusComponent status={option} />
                }}
                className={styles.element}
                value={filters.status}
                onSelect={onSetStatus}
            />
        </div>
    )
}
