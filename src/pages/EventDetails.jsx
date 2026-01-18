import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getEventById } from '@/data/mockEvents';
import { Calendar, Clock, MapPin, Ticket, Users, ArrowLeft, Star, Heart, Share2, CheckCircle } from 'lucide-react';
import MissionRegistrationModal from '@/components/events/MissionRegistrationModal';
import './EventDetails.css';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const event = getEventById(id);
    const [isRegistered, setIsRegistered] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!event) {
        return (
            <div className="not-found-state">
                <div className="nf-icon-box">
                    <Star className="w-12 h-12 text-muted-foreground" />
                </div>
                <h1 className="font-display text-4xl font-bold text-foreground mb-4">Event Not Found</h1>
                <p className="text-muted-foreground text-lg mb-8">Looks like this event has moved or doesn't exist.</p>
                <button
                    onClick={() => navigate('/')}
                    className="nf-button"
                >
                    Browse All Events
                </button>
            </div>
        );
    }

    const spotsLeft = event.capacity - event.registered;
    const capacityPercentage = (event.registered / event.capacity) * 100;

    return (
        <div className="event-details-container">

            {/* --- Navigation Bar --- */}
            <nav className="details-nav">
                <div className="container details-nav-content">
                    <button
                        onClick={() => navigate('/')}
                        className="back-link-button group"
                    >
                        <div className="back-circle">
                            <ArrowLeft className="w-4 h-4 text-secondary" />
                        </div>
                        Back to Events
                    </button>
                    <div className="nav-actions">
                        <button className="nav-action-btn">
                            <Heart className="w-6 h-6" />
                        </button>
                        <button className="nav-action-btn">
                            <Share2 className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </nav>

            <main className="container event-main">
                <div className="event-grid">

                    {/* --- Left Column: Images & Content --- */}
                    <div className="left-col">

                        {/* Hero Image */}
                        <div className="hero-image-box group">
                            <img
                                src={event.images[0]}
                                alt={event.title}
                                className="hero-image"
                            />
                            <div className="image-badges">
                                <span className="category-badge">
                                    {event.category || 'Special Event'}
                                </span>
                                {spotsLeft < 10 && spotsLeft > 0 && (
                                    <span className="urgent-badge">
                                        Almost Full!
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h2 className="about-header">About This Event</h2>
                            <div className="about-text">
                                <p>{event.fullDescription || event.description}</p>
                            </div>
                        </div>

                        {/* Highlights/Loadout */}
                        <div className="highlights-box">
                            <h3 className="highlights-header">
                                <Star className="w-6 h-6 text-joy-gold fill-current" />
                                What's Included
                            </h3>
                            <div className="highlights-grid">
                                {['Game Master Guidance', 'All Equipment Provided', 'Snacks & Drinks', `Earn ${event.pointsEarned} Joy Points`].map((item, i) => (
                                    <div key={i} className="highlight-item">
                                        <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* --- Right Column: Sidebar --- */}
                    <div className="right-col">
                        <div className="sidebar-sticky">

                            {/* Title & Stats */}
                            <div>
                                <h1 className="event-main-title">
                                    {event.title}
                                </h1>
                                <div className="flex flex-wrap gap-4 text-muted-foreground">
                                    <span className="host-tag">
                                        Hosted by Joy Juncture
                                    </span>
                                </div>
                            </div>

                            {/* Booking Card */}
                            <div className="booking-card">
                                <div className="mb-8" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}> {/* Inline reset for gap since space-y removed */}
                                    {/* Date */}
                                    <div className="flex items-center gap-4">
                                        <div className="info-icon-box">
                                            <Calendar className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="info-label">Date</div>
                                            <div className="info-value">
                                                {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Time */}
                                    <div className="flex items-center gap-4">
                                        <div className="info-icon-box">
                                            <Clock className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="info-label">Time</div>
                                            <div className="info-value">{event.time}</div>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="flex items-center gap-4">
                                        <div className="info-icon-box">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="info-label">Location</div>
                                            <div className="info-value">{event.location}</div>
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-center gap-4">
                                        <div className="info-icon-box">
                                            <Ticket className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="info-label">Entry Fee</div>
                                            <div className="price-value">
                                                ₹{event.price * 80} <span className="price-unit">/ person</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Capacity Bar */}
                                <div className="capacity-section">
                                    <div className="capacity-header">
                                        <span className="text-muted-foreground">Capacity</span>
                                        <span style={{ color: spotsLeft < 5 ? '#EF4444' : 'var(--secondary)' }}>
                                            {spotsLeft} spots left
                                        </span>
                                    </div>
                                    <div className="capacity-bar-bg">
                                        <div
                                            className="capacity-bar-fill"
                                            style={{ width: `${capacityPercentage}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="register-button"
                                >
                                    Register Now
                                </button>
                                <p className="secure-text">
                                    Instant confirmation • Secure booking
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </main>

            {/* --- Registration Modal --- */}
            <MissionRegistrationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                event={event}
            />
        </div>
    );
};

export default EventDetails;
