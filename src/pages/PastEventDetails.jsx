import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEventById } from '@/data/mockEvents';
import { Calendar, MapPin, Users, ArrowLeft, Image as ImageIcon } from 'lucide-react';

import './PastEventDetails.css';

const PastEventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const event = getEventById(id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!event) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center font-display text-2xl text-muted-foreground">
                Archive Not Found
            </div>
        );
    }

    return (
        <div className="past-event-container">

            {/* --- LEFT VISUAL PANEL (FIXED/STICKY) --- */}
            <div className="visual-panel">
                <img
                    src={event.images[0]}
                    alt={event.title}
                    className="visual-image"
                />

                {/* Overlay Gradient */}
                <div className="visual-overlay" />

                {/* Back Button */}
                <button
                    onClick={() => navigate('/')}
                    className="back-button"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Events
                </button>

                {/* Mobile Title Overlay */}
                <div className="mobile-title-overlay">
                    <h1 className="mobile-title">
                        {event.title}
                    </h1>
                </div>
            </div>

            {/* --- RIGHT DATA PANEL (SCROLLABLE) --- */}
            <div className="data-panel">

                {/* Header (Desktop) */}
                <header className="desktop-header">
                    <h1 className="event-title-desktop">
                        {event.title}
                    </h1>

                    <div className="meta-row">
                        <div className="meta-item">
                            <Calendar className="meta-icon" />
                            {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <div className="meta-item">
                            <MapPin className="meta-icon" />
                            {event.location}
                        </div>
                    </div>
                </header>

                {/* The Vibe / Description */}
                <section>
                    <div className="vibe-tag">
                        The Vibe
                    </div>
                    <blockquote className="vibe-quote">
                        "{event.description}"
                    </blockquote>
                </section>

                {/* About the Event */}
                <section className="text-prose">
                    <h3 className="section-title">About the Event</h3>
                    <p>
                        {event.fullDescription || event.description}
                    </p>
                    {event.highlights && (
                        <div className="highlights-box">
                            <h4 className="highlights-title">
                                <Users className="w-5 h-5 text-primary" />
                                Community Highlights
                            </h4>
                            <p className="text-sm">{event.highlights}</p>
                        </div>
                    )}
                </section>

                {/* Stats Grid */}
                <section>
                    <div className="stats-grid">
                        <div>
                            <span className="stat-label">Total Attendees</span>
                            <span className="stat-value">{event.registered}</span>
                        </div>
                        <div>
                            <span className="stat-label">Moments Captured</span>
                            <span className="stat-value">{event.images?.length || 0}</span>
                        </div>
                    </div>
                </section>

                {/* Photo Gallery */}
                {event.images && event.images.length > 0 && (
                    <section>
                        <h3 className="gallery-section-title">
                            <ImageIcon className="w-6 h-6 text-primary" />
                            Photo Gallery
                        </h3>
                        <div className="gallery-grid">
                            {event.images.map((img, index) => (
                                <div key={index} className="gallery-item">
                                    <img
                                        src={img}
                                        alt={`Gallery ${index + 1}`}
                                        className="gallery-img"
                                    />
                                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300" />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Footer */}
                <div className="footer">
                    <p className="text-muted-foreground text-sm font-medium">
                        Looking for more? <span onClick={() => navigate('/')} className="footer-link">Browse upcoming events</span>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default PastEventDetails;
