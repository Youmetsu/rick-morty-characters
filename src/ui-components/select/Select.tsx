import {type KeyboardEvent, type ReactElement, type ReactNode, useMemo, useRef, useState} from 'react'
import classNames from 'classnames'
import {FocusTrap} from 'focus-trap-react'
import {ArrowDownFilledIcon} from '@/assets'
import styles from './Select.module.css'

interface SelectProps<T extends ReactNode> {
    options: T[]
    value?: T | null
    size?: 'large' | 'small'
    placeholder?: string
    renderDecoration?: (option: T) => ReactElement
    className?: string
    onSelect?: (option: T | null) => void
    dataTestIds?: {
        container: string
        button: string
        options: string
    }
}

export function Select<T extends ReactNode>({
    options,
    size = 'large',
    placeholder,
    renderDecoration,
    className,
    value,
    onSelect,
    dataTestIds,
}: SelectProps<T>) {
    const [isOpen, setIsOpen] = useState(false)
    const [isKeyboardNav, setIsKeyboardNav] = useState(false)
    const optionRefs = useRef<(HTMLLIElement | null)[]>([])
    const optionsListRef = useRef<HTMLUListElement | null>(null)

    // Хак для обновления initialFocus в focus-trap-react
    // focus-trap-react читает focusTrapOptions только один раз — в конструкторе,
    // поэтому initialFocus должна быть стабильной функцией (никогда не пересоздаваться),
    // которая находит выбранную опцию, запрашивая живой DOM в момент фактического вызова
    // — а не замыкается на value/options из того рендера, который случайно оказался первым.
    const getInitialFocusElement = useMemo(
        () => () => {
            const container = optionsListRef.current
            if (!container) {
                return false
            }

            return (
                container.querySelector<HTMLLIElement>('[role="option"][aria-selected="true"]') ??
                container.querySelector<HTMLLIElement>('[role="option"]') ??
                false
            )
        },
        []
    )

    const handleButtonKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'ArrowDown' || event.key === 'Enter') {
            event.preventDefault()
            setIsKeyboardNav(true)
            setIsOpen(true)
        }
    }

    const handleKeyDown = (event: KeyboardEvent, option: T | null, index: number) => {
        switch (event.key) {
            case 'Enter':
            case ' ': {
                event.preventDefault()
                onSelect?.(option)
                setIsOpen(false)
                break
            }
            case 'ArrowDown': {
                event.preventDefault()
                setIsKeyboardNav(true)
                optionRefs.current[(index + 1) % options.length]?.focus()
                break
            }
            case 'ArrowUp': {
                event.preventDefault()
                setIsKeyboardNav(true)
                optionRefs.current[(index - 1 + options.length) % options.length]?.focus()
                break
            }
        }
    }

    const handleSelectValue = (option: T | null) => {
        onSelect?.(option)
        setIsOpen(false)
    }

    return (
        <FocusTrap
            active={isOpen}
            focusTrapOptions={{
                initialFocus: getInitialFocusElement,
                returnFocusOnDeactivate: false,
                escapeDeactivates: true,
                clickOutsideDeactivates: true,
                onDeactivate: () => setIsOpen(false),
            }}
        >
            <div
                data-testid={dataTestIds?.container}
                className={classNames(styles.container, className, {
                    [styles.large]: size === 'large',
                    [styles.small]: size === 'small',
                })}
            >
                <button
                    type='button'
                    tabIndex={isOpen ? -1 : 0}
                    data-testid={dataTestIds?.button}
                    className={classNames(styles.button, {
                        [styles.large]: size === 'large',
                        [styles.small]: size === 'small',
                    })}
                    onClick={() => {
                        setIsKeyboardNav(false)
                        setIsOpen((prevState) => !prevState)
                    }}
                    onKeyDown={handleButtonKeyDown}
                >
                    <div
                        className={classNames(styles.buttonText, {
                            [styles.buttonTextLarge]: size === 'large',
                            [styles.buttonTextSmall]: size === 'small',
                            'text-small': size === 'small',
                        })}
                    >
                        {value ?? placeholder}
                        {value && renderDecoration?.(value)}
                    </div>
                    <ArrowDownFilledIcon
                        className={classNames({
                            [styles.arrowIconLarge]: size === 'large',
                            [styles.arrowIconSmall]: size === 'small',
                            [styles.arrowIconClosed]: isOpen,
                        })}
                    />
                </button>
                {isOpen && (
                    <ul
                        ref={optionsListRef}
                        className={classNames(styles.options, {
                            [styles.optionsLarge]: size === 'large',
                            [styles.optionsSmall]: size === 'small',
                            [styles.optionsKeyboardNav]: isKeyboardNav,
                        })}
                        role='listbox'
                        data-testid={dataTestIds?.options}
                    >
                        {options.map((option, index) => (
                            <li
                                key={String(option)}
                                ref={(el) => {
                                    optionRefs.current[index] = el
                                }}
                                className={classNames(styles.option, {
                                    'text-select-large': size === 'large',
                                    'text-small': size === 'small',
                                })}
                                role='option'
                                aria-selected={option === value}
                                tabIndex={0}
                                onClick={() => handleSelectValue(option)}
                                onKeyDown={(event) => handleKeyDown(event, option, index)}
                                onMouseMove={(event) => {
                                    setIsKeyboardNav(false)
                                    event.currentTarget.focus()
                                }}
                            >
                                <div>{option}</div>
                                {renderDecoration && renderDecoration(option)}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </FocusTrap>
    )
}
