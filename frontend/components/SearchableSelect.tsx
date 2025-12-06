'use client';

import { useState, useMemo } from 'react';
import { clsx } from 'clsx';
import { Search } from 'lucide-react';

interface SearchableSelectProps {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder?: string;
    className?: string;
    disabled?: boolean;
}

export function SearchableSelect({
    value,
    onChange,
    options,
    placeholder = 'Select...',
    className,
    disabled = false,
    allowCustomValue = false,
    recentSelections = [],
}: SearchableSelectProps & { allowCustomValue?: boolean; recentSelections?: string[] }) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');

    const query = search.toLowerCase().trim();

    // 1. Identify valid recents (must be in options)
    const validRecents = useMemo(() => {
        return recentSelections.filter((r) => options.includes(r));
    }, [recentSelections, options]);

    // 2. Filter recents based on search
    const filteredRecents = useMemo(() => {
        if (!query) return validRecents;
        return validRecents.filter((opt) => opt.toLowerCase().includes(query));
    }, [validRecents, query]);

    // 3. Filter remaining options (exclude recents)
    const filteredOptions = useMemo(() => {
        const others = options.filter((opt) => !validRecents.includes(opt));
        if (!query) return others;
        return others.filter((opt) => opt.toLowerCase().includes(query));
    }, [options, query, validRecents]);

    const hasResults = filteredRecents.length > 0 || filteredOptions.length > 0;

    const handleSelect = (option: string) => {
        onChange(option);
        setIsOpen(false);
        setSearch('');
    };

    const displayValue = value || placeholder;

    return (
        <div className="relative">
            {/* Trigger */}
            <button
                type="button"
                onClick={() => !disabled && setIsOpen(!isOpen)}
                className={clsx(
                    'input flex items-center justify-between w-full',
                    disabled && 'opacity-50 cursor-not-allowed',
                    className
                )}
                disabled={disabled}
            >
                <span className={clsx(!value && 'text-muted-foreground')}>
                    {displayValue}
                </span>
                <svg
                    className={clsx(
                        'h-4 w-4 transition-transform',
                        isOpen && 'rotate-180'
                    )}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>

            {/* Dropdown */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Menu */}
                    <div className="absolute z-50 w-full mt-2 bg-card border border-border rounded-lg shadow-xl max-h-80 flex flex-col">
                        {/* Search Input */}
                        <div className="p-2 border-b border-border">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search..."
                                    className="input pl-9 text-sm"
                                    autoFocus
                                />
                            </div>
                        </div>

                        {/* Options */}
                        <div className="overflow-y-auto flex-1">
                            {!hasResults && !allowCustomValue ? (
                                <div className="p-4 text-center text-sm text-muted-foreground">
                                    No results found
                                </div>
                            ) : (
                                <div className="p-1">
                                    {/* Recent Selections */}
                                    {filteredRecents.length > 0 && (
                                        <>
                                            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground opacity-70">
                                                Recently Used
                                            </div>
                                            {filteredRecents.map((option) => (
                                                <button
                                                    key={option}
                                                    type="button"
                                                    onClick={() => handleSelect(option)}
                                                    className={clsx(
                                                        'w-full px-3 py-2 text-left text-sm rounded-md transition-colors',
                                                        'hover:bg-secondary focus:bg-secondary outline-none',
                                                        value === option && 'bg-primary/10 text-primary font-medium'
                                                    )}
                                                >
                                                    {option}
                                                </button>
                                            ))}
                                            <div className="my-1 border-t border-border" />
                                        </>
                                    )}

                                    {/* Other Options */}
                                    {filteredOptions.length > 0 && filteredOptions.map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => handleSelect(option)}
                                            className={clsx(
                                                'w-full px-3 py-2 text-left text-sm rounded-md transition-colors',
                                                'hover:bg-secondary focus:bg-secondary outline-none',
                                                value === option && 'bg-primary/10 text-primary font-medium'
                                            )}
                                        >
                                            {option}
                                        </button>
                                    ))}

                                    {/* Custom Value Option */}
                                    {allowCustomValue && search.trim() && !options.includes(search.trim()) && (
                                        <button
                                            type="button"
                                            onClick={() => handleSelect(search.trim())}
                                            className="w-full px-3 py-2 text-left text-sm rounded-md transition-colors hover:bg-secondary focus:bg-secondary outline-none text-primary italic border-t border-border mt-1"
                                        >
                                            Use "{search.trim()}"
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
