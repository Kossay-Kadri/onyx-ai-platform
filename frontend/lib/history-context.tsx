'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface HistoryItem {
    id: string;
    title: string;
    type: 'STUDY_PACK' | 'CV' | 'COVER_LETTER' | 'PROJECT_OUTLINE' | 'ROADMAP';
    subject?: string;
    chapter?: string;
    speciality?: string;
    sectionsCount?: number;
    createdAt: string;
    status: 'completed' | 'processing' | 'failed';
}

interface HistoryContextType {
    items: HistoryItem[];
    addItem: (item: Omit<HistoryItem, 'id' | 'createdAt'> & { id?: string; createdAt?: string }) => void;
    removeItem: (id: string) => void;
    updateItem: (id: string, updates: Partial<HistoryItem>) => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

// Initial sample data
const initialItems: HistoryItem[] = [
    {
        id: '1',
        title: 'Introduction to Machine Learning',
        type: 'STUDY_PACK',
        subject: 'Machine Learning',
        chapter: 'Foundations',
        speciality: 'AI',
        sectionsCount: 6,
        createdAt: '2024-01-15T10:30:00Z',
        status: 'completed',
    },
    {
        id: '2',
        title: 'Data Structures Review',
        type: 'STUDY_PACK',
        subject: 'Data Structures',
        chapter: 'Trees & Graphs',
        speciality: 'Computer Science',
        sectionsCount: 4,
        createdAt: '2024-01-14T15:45:00Z',
        status: 'completed',
    },
    {
        id: '3',
        title: 'Software Engineer CV',
        type: 'CV',
        createdAt: '2024-01-13T09:00:00Z',
        status: 'completed',
    },
    {
        id: '4',
        title: 'Cover Letter - Google',
        type: 'COVER_LETTER',
        createdAt: '2024-01-12T14:20:00Z',
        status: 'completed',
    },
];

export function HistoryProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<HistoryItem[]>(initialItems);

    const addItem = (item: Omit<HistoryItem, 'id' | 'createdAt'> & { id?: string; createdAt?: string }) => {
        const newItem: HistoryItem = {
            ...item,
            id: item.id || Date.now().toString(),
            createdAt: item.createdAt || new Date().toISOString(),
        };
        setItems(prev => [newItem, ...prev]);
    };

    const removeItem = (id: string) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const updateItem = (id: string, updates: Partial<HistoryItem>) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, ...updates } : item
        ));
    };

    return (
        <HistoryContext.Provider value={{ items, addItem, removeItem, updateItem }}>
            {children}
        </HistoryContext.Provider>
    );
}

export function useHistory() {
    const context = useContext(HistoryContext);
    if (context === undefined) {
        throw new Error('useHistory must be used within a HistoryProvider');
    }
    return context;
}
