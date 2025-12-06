'use client';

import { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import clsx from 'clsx';

interface DatePickerProps {
    value?: string;
    onChange: (date: string) => void;
    placeholder?: string;
    label?: string;
    className?: string;
    disabled?: boolean;
}

export default function DatePicker({ value, onChange, placeholder = "Select date", label, className, disabled }: DatePickerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Initial Date State
    const initialDate = value ? new Date(value) : new Date();
    const [viewDate, setViewDate] = useState(initialDate); // The month we are viewing

    // Year Editing State
    const [isEditingYear, setIsEditingYear] = useState(false);
    const [yearInput, setYearInput] = useState(initialDate.getFullYear().toString());

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Date Math Helpers
    const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year: number, month: number) => {
        let day = new Date(year, month, 1).getDay();
        return day === 0 ? 6 : day - 1;
    };

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const currentYear = viewDate.getFullYear();
    const currentMonth = viewDate.getMonth();

    const changeMonth = (offset: number) => {
        const newDate = new Date(currentYear, currentMonth + offset, 1);
        setViewDate(newDate);
        setYearInput(newDate.getFullYear().toString());
    };

    const handleYearSubmit = () => {
        const newYear = parseInt(yearInput);
        if (!isNaN(newYear) && newYear > 1900 && newYear < 2100) {
            const newDate = new Date(newYear, currentMonth, 1);
            setViewDate(newDate);
        } else {
            setYearInput(currentYear.toString()); // Revert if invalid
        }
        setIsEditingYear(false);
    };

    const handleSelect = (day: number) => {
        const monthStr = (currentMonth + 1).toString().padStart(2, '0');
        const dayStr = day.toString().padStart(2, '0');
        const dateStr = `${currentYear}-${monthStr}-${dayStr}`;
        onChange(dateStr);
        setIsOpen(false);
    };

    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const startDay = getFirstDayOfMonth(currentYear, currentMonth);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const blanks = Array.from({ length: startDay }, (_, i) => i);

    return (
        <div className={clsx("relative", className)} ref={containerRef}>
            {label && <label className="text-xs font-bold uppercase text-muted-foreground ml-1 mb-1.5 block">{label}</label>}

            <div
                className={clsx(
                    "relative group cursor-pointer",
                    disabled ? "opacity-50 pointer-events-none" : ""
                )}
                onClick={() => !disabled && setIsOpen(!isOpen)}
            >
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-indigo-400 transition-colors" />
                <div className={clsx(
                    "input pl-10 w-full bg-secondary/20 hover:bg-secondary/30 transition-colors flex items-center h-10",
                    !value && "text-muted-foreground"
                )}>
                    {value ? new Date(value).toLocaleDateString('en-GB') : placeholder}
                </div>
            </div>

            {/* Dropdown Calendar */}
            {isOpen && (
                <div className="absolute top-full left-0 mt-2 p-4 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl z-50 w-[300px] animate-in fade-in zoom-in-95 duration-200">

                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                        <button onClick={() => changeMonth(-1)} className="p-1 hover:bg-white/10 rounded-lg text-white transition-colors">
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-1 font-bold text-white">
                            <span className="capitalize">{months[currentMonth]}</span>
                            {isEditingYear ? (
                                <input
                                    autoFocus
                                    type="number"
                                    value={yearInput}
                                    onChange={(e) => setYearInput(e.target.value)}
                                    onBlur={handleYearSubmit}
                                    onKeyDown={(e) => e.key === 'Enter' && handleYearSubmit()}
                                    className="w-16 bg-white/10 text-center rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                />
                            ) : (
                                <span
                                    onClick={() => { setIsEditingYear(true); setYearInput(currentYear.toString()); }}
                                    className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors text-indigo-400"
                                    title="Click to edit year"
                                >
                                    {currentYear}
                                </span>
                            )}
                        </div>

                        <button onClick={() => changeMonth(1)} className="p-1 hover:bg-white/10 rounded-lg text-white transition-colors">
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Days Header */}
                    <div className="grid grid-cols-7 mb-2 text-center">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                            <div key={i} className="text-xs font-bold text-muted-foreground py-1">{d}</div>
                        ))}
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7 gap-1">
                        {blanks.map((_, i) => (
                            <div key={`blank-${i}`} />
                        ))}
                        {days.map(day => {
                            const isSelected = value &&
                                new Date(value).getDate() === day &&
                                new Date(value).getMonth() === currentMonth &&
                                new Date(value).getFullYear() === currentYear;

                            const isToday =
                                new Date().getDate() === day &&
                                new Date().getMonth() === currentMonth &&
                                new Date().getFullYear() === currentYear;

                            return (
                                <button
                                    key={day}
                                    onClick={(e) => { e.stopPropagation(); handleSelect(day); }}
                                    className={clsx(
                                        "h-8 w-8 rounded-full flex items-center justify-center text-sm transition-all font-medium",
                                        isSelected
                                            ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                                            : "text-white/80 hover:bg-white/10 hover:text-white",
                                        isToday && !isSelected && "border border-indigo-500/50 text-indigo-400"
                                    )}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
