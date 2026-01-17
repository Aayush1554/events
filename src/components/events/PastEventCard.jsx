import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PastEventCard = ({ event }) => {
    return (
        <div className="group relative bg-muted/30 border border-border hover:border-primary/30 transition-all duration-300 h-full flex flex-col rounded-3xl overflow-hidden shadow-sm hover:shadow-lg">

            {/* Image Overlay */}
            <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                    src={event.images[0]}
                    alt={event.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />

                <div className="absolute top-4 left-4 z-20">
                    <span className="bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider text-muted-foreground">
                        Past Event
                    </span>
                </div>
            </div>

            <div className="relative z-10 p-6 flex flex-col h-full bg-white/50 backdrop-blur-sm">

                {/* Title */}
                <div className="mb-2">
                    <h3 className="font-display text-xl font-bold text-foreground/80 group-hover:text-primary transition-colors duration-300">
                        {event.title}
                    </h3>
                </div>

                {/* Date */}
                <div className="mt-auto space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>

                    <Link
                        to={`/events/past/${event.id}`}
                        className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors group-hover:gap-3"
                    >
                        View Gallery
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PastEventCard;
