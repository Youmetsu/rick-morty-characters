import {useId, useRef} from 'react'
import classNames from 'classnames'
import type {ChangeEvent, ReactElement} from 'react'
import {CrossIcon} from '@/assets'
import styles from './Input.module.css'

interface InputProps {
    value?: string
    label?: string
    variant?: 'underlined' | 'bordered'
    placeholder?: string
    renderDecoration?: () => ReactElement
    className?: string
    classNameContainer?: string
    onChange?: (value: string) => void
    dataTestIds?: {
        label: string
        inputContainer: string
        input: string
        crossIcon: string
    }
}

export function Input({
    value,
    label,
    variant = 'underlined',
    placeholder,
    renderDecoration,
    className,
    classNameContainer,
    onChange,
    dataTestIds,
}: InputProps) {
    const inputRef = useRef<HTMLInputElement>(null)
    const inputId = useId()

    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        onChange?.(e.currentTarget.value)
    }

    const handleClear = (): void => {
        inputRef.current?.focus()
        onChange?.('')
    }

    return (
        <div className={classNames(styles.input, classNameContainer)}>
            {label && (
                <label
                    htmlFor={inputId}
                    className={styles.label}
                    data-testid={dataTestIds?.label}
                >
                    {label}
                </label>
            )}
            <div
                className={classNames(styles.container, {
                    [styles.containerUnderlined]: variant === 'underlined',
                    [styles.containerBordered]: variant === 'bordered',
                })}
                data-testid={dataTestIds?.inputContainer}
            >
                {renderDecoration && <div className={styles.decoration}>{renderDecoration()}</div>}
                <input
                    ref={inputRef}
                    type='text'
                    id={inputId}
                    placeholder={placeholder}
                    value={value || ''}
                    onChange={handleChange}
                    className={classNames(styles.field, className, {
                        [styles.fieldUnderlined]: variant === 'underlined',
                        'text-bold-large': variant === 'underlined',
                        [styles.fieldBordered]: variant === 'bordered',
                    })}
                    data-testid={dataTestIds?.input}
                />
                {value && (
                    <button
                        type='button'
                        aria-label='Очистить поле'
                        className={classNames(styles.clearIcon, {
                            [styles.clearIconUnderlined]: variant === 'underlined',
                            [styles.clearIconBordered]: variant === 'bordered',
                        })}
                        onClick={handleClear}
                        data-testid={dataTestIds?.crossIcon}
                    >
                        <CrossIcon aria-hidden='true' />
                    </button>
                )}
            </div>
        </div>
    )
}
