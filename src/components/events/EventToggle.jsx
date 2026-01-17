import { cn } from '@/lib/utils';
import React from 'react';

const EventToggle = ({ activeView, onToggle }) => {
    return (
        <div className="flex justify-center mb-12 relative z-20 w-full">
            <div className="flex w-full max-w-3xl bg-white p-1 rounded-full shadow-sm border border-border">
                <button
                    onClick={() => onToggle('upcoming')}
                    className={cn(
                        'flex-1 py-3 text-center text-sm font-bold uppercase tracking-wider rounded-full transition-all duration-300 whitespace-nowrap',
                        activeView === 'upcoming'
                            ? 'bg-primary text-white shadow-md'
                            : 'text-muted-foreground hover:bg-muted/50'
                    )}
                >
                    Upcoming Events
                </button>

                <button
                    onClick={() => onToggle('past')}
                    className={cn(
                        'flex-1 py-3 text-center text-sm font-bold uppercase tracking-wider rounded-full transition-all duration-300 whitespace-nowrap',
                        activeView === 'past'
                            ? 'bg-primary text-white shadow-md'
                            : 'text-muted-foreground hover:bg-muted/50'
                    )}
                >
                    Archives
                </button>
            </div>
        </div>
    );
};

export default EventToggle;
