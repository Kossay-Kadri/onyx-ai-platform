'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { clsx } from 'clsx';
import { GripVertical } from 'lucide-react';

interface ResizableSplitterProps {
    leftPanel?: React.ReactNode;
    rightPanel?: React.ReactNode;
    children?: React.ReactNode;
    initialLeftWidth?: number; // percentage, e.g., 40 for 40%
    minLeftWidth?: number; // percentage
    maxLeftWidth?: number; // percentage
    isDraggable?: boolean;
}

export function ResizableSplitter({
    leftPanel,
    rightPanel,
    children,
    initialLeftWidth = 40,
    minLeftWidth = 20,
    maxLeftWidth = 80,
    isDraggable = true
}: ResizableSplitterProps) {
    const [leftWidth, setLeftWidth] = useState(initialLeftWidth);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Determine content
    let leftContent = leftPanel;
    let rightContent = rightPanel;

    if (!leftContent && !rightContent && children) {
        const kids = React.Children.toArray(children);
        if (kids.length >= 2) {
            leftContent = kids[0];
            rightContent = kids[1];
        }
    }

    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        if (!isDraggable) return;
        setIsDragging(true);
        e.preventDefault();
    }, [isDraggable]);

    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
    }, []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging || !containerRef.current) return;

        const containerRect = containerRef.current.getBoundingClientRect();
        const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;

        if (newLeftWidth >= minLeftWidth && newLeftWidth <= maxLeftWidth) {
            setLeftWidth(newLeftWidth);
        }
    }, [isDragging, minLeftWidth, maxLeftWidth]);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            document.body.style.cursor = 'col-resize';
            document.body.style.userSelect = 'none';
        } else {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
        };
    }, [isDragging, handleMouseMove, handleMouseUp]);

    return (
        <div ref={containerRef} className="flex h-full w-full overflow-hidden">
            {/* Left Panel */}
            <div
                style={{ width: `${leftWidth}%` }}
                className="h-full overflow-hidden shrink-0"
            >
                {leftContent}
            </div>

            {/* Divider / Handle */}
            <div
                className={clsx(
                    "w-1 md:w-3 bg-border/50 hover:bg-primary/50 flex items-center justify-center cursor-col-resize transition-colors z-10 shrink-0 select-none",
                    isDragging && "bg-primary"
                )}
                onMouseDown={handleMouseDown}
            >
                <div className="h-8 w-1 bg-border rounded-full hidden md:block" />
            </div>

            {/* Right Panel */}
            <div
                style={{ width: `${100 - leftWidth}%` }}
                className="h-full overflow-hidden shrink-0 flex-1"
            >
                {rightContent}
            </div>
        </div>
    );
}
