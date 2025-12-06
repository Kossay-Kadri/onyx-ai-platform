'use client';

import { useState, useEffect } from 'react';

export function useRecentValues(key: string, maxItems: number = 5) {
    const [recentValues, setRecentValues] = useState<string[]>([]);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const stored = localStorage.getItem(key);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) {
                    setRecentValues(parsed);
                }
            } catch (e) {
                console.error('Failed to parse recent values', e);
            }
        }
    }, [key]);

    const addRecentValue = (value: string) => {
        if (!value) return;
        setRecentValues((prev) => {
            // Remove if exists, then unshift to top
            const filtered = prev.filter((v) => v !== value);
            const newValues = [value, ...filtered].slice(0, maxItems);
            localStorage.setItem(key, JSON.stringify(newValues));
            return newValues;
        });
    };

    return { recentValues: isMounted ? recentValues : [], addRecentValue };
}
