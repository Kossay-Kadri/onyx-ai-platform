import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';

interface Option {
    value: string;
    label: string;
}

interface CustomSelectProps {
    value: string;
    onChange: (value: string) => void;
    options: string[] | Option[];
    placeholder?: string;
    icon?: React.ReactNode;
    className?: string;
}

export default function CustomSelect({ value, onChange, options, placeholder = "Select...", icon, className }: CustomSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    const getLabel = (val: string) => {
        if (!val) return '';
        const found = options.find(o => (typeof o === 'string' ? o : o.value) === val);
        if (!found) return val;
        return typeof found === 'string' ? found : found.label;
    };

    return (
        <div className={clsx("relative group", className)} ref={containerRef}>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-hover:text-indigo-400 transition-colors pointer-events-none z-10">
                {icon}
            </div>

            <div
                onClick={() => setIsOpen(!isOpen)}
                className={clsx(
                    "input w-full bg-secondary/20 hover:bg-secondary/30 transition-colors flex items-center justify-between cursor-pointer py-2",
                    icon ? "pl-10" : "pl-3",
                    !value && "text-muted-foreground"
                )}
            >
                <span className="truncate">{value ? getLabel(value) : placeholder}</span>
                <ChevronDown className={clsx("w-4 h-4 transition-transform text-muted-foreground", isOpen && "rotate-180")} />
            </div>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 py-1 max-h-60 overflow-y-auto">
                    {options.map((opt) => {
                        const optValue = typeof opt === 'string' ? opt : opt.value;
                        const optLabel = typeof opt === 'string' ? opt : opt.label;
                        const isSelected = value === optValue;

                        return (
                            <div
                                key={optValue}
                                onClick={() => handleSelect(optValue)}
                                className={clsx(
                                    "px-4 py-2 text-sm cursor-pointer transition-colors flex items-center justify-between",
                                    isSelected ? "bg-indigo-500/10 text-indigo-400" : "text-white/80 hover:bg-white/5 hover:text-white"
                                )}
                            >
                                {optLabel}
                                {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
