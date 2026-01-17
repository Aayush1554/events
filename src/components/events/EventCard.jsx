import React from 'react';
import { Calendar, Clock, MapPin, Ticket, ArrowRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EventCard = ({ event }) => {
    const navigate = useNavigate();
    const spotsLeft = event.capacity - event.registered;
    const isCritical = spotsLeft <= 5;

    return (
        <div
            onClick={() => navigate(`/events/${event.id}`)}
            className="group relative bg-card border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1"
        >
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                    src={event.images[0]}
                    alt={event.title}
                    className="w-full h-full object-cover grayscale-0 group-hover:scale-105 transition-transform duration-700"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                    <div className="bg-white/90 backdrop-blur text-foreground px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider shadow-sm">
                        {event.category || 'Event'}
                    </div>
                </div>

                {isCritical && (
                    <div className="absolute top-4 right-4 z-20">
                        <span className="bg-red-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-sm animate-pulse">
                            Few Spots Left!
                        </span>
                    </div>
                )}
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col flex-grow bg-white">
                {/* Header */}
                <div className="mb-4">
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2 leading-tight group-hover:text-primary transition-colors">
                        {event.title}
                    </h3>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6 flex-grow">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} • {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="line-clamp-1">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                        <Ticket className="w-4 h-4 text-primary" />
                        <span>₹{event.price * 80}</span>
                    </div>
                </div>

                {/* Action */}
                <div className="mt-auto pt-4 border-t border-border/50">
                    <button className="w-full flex items-center justify-between text-primary font-bold text-sm tracking-widest uppercase group-hover:gap-4 transition-all">
                        <span>Join Event</span>
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                            <ArrowRight className="w-4 h-4" />
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventCard;
