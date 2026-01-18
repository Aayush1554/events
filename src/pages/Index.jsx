import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Gamepad2, Sparkles, Heart, Send, Puzzle, Ghost } from 'lucide-react';
import EventToggle from '@/components/events/EventToggle';
import EventCard from '@/components/events/EventCard';
import PastEventCard from '@/components/events/PastEventCard';
import { getUpcomingEvents, getPastEvents } from '@/data/mockEvents';
import './Index.css';

const Index = () => {
    const location = useLocation();
    const [activeView, setActiveView] = useState('upcoming');

    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const tab = searchParams.get('tab');
        if (tab === 'past' || tab === 'upcoming') {
            setActiveView(tab);
        }
    }, [location]);

    const upcomingEvents = getUpcomingEvents();
    const pastEvents = getPastEvents();

    return (
        <div className="index-page">

            {/* --- Navigation --- */}
            <nav className="navbar">
                <div className="container nav-container">
                    <div className="brand-wrapper">
                        <div className="brand-icon-box">
                            <Gamepad2 className="w-7 h-7 text-white" />
                        </div>
                        <span className="brand-name">
                            Joy Juncture
                        </span>
                    </div>
                </div>
            </nav>

            {/* --- Hero Section --- */}
            <header className="hero-section">
                <div className="container relative z-10">
                    <div className="hero-badge">
                        <Sparkles className="w-4 h-4 text-joy-gold" style={{ color: '#FFD700' }} /> {/* Inline for gold specificity if var missing */}
                        <span className="text-sm font-bold text-foreground/70 uppercase tracking-wider">Where Play Meets Community</span>
                    </div>

                    <h1 className="hero-title">
                        We Keep It <span className="fresh-text">Fresh</span>.<br />
                        We Keep It <span className="fun-text">Fun!</span>
                    </h1>

                    <p className="hero-subtitle">
                        Join the most vibrant board game community in town. Weekly events, friendly faces, and endless fun awaits.
                    </p>
                </div>

                {/* Floating Icons */}
                <div className="floating-icon icon-puzzle">
                    <Puzzle className="w-16 h-16" />
                </div>
                <div className="floating-icon icon-ghost">
                    <Ghost className="w-20 h-20" />
                </div>

                {/* Decorative Blobs */}
                <div className="blob-top" />
                <div className="blob-bottom" />

                {/* Wave Divider Bottom */}
                <div className="wave-divider">
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] fill-background" style={{ fill: 'var(--background)' }}>
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                    </svg>
                </div>
            </header>

            {/* --- Events Section --- */}
            <main className="container main-content">
                <div className="events-toggle-wrapper">
                    <EventToggle activeView={activeView} onToggle={setActiveView} />
                </div>

                <div style={{ minHeight: '400px' }}>
                    {activeView === 'upcoming' && (
                        <div className="events-grid">
                            {upcomingEvents.length > 0 ? (
                                upcomingEvents.map((event) => (
                                    <EventCard key={event.id} event={event} />
                                ))
                            ) : (
                                <div className="empty-state">
                                    <p className="text-muted-foreground text-xl">
                                        No upcoming events announced yet. Stay tuned!
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeView === 'past' && (
                        <div className="events-grid">
                            {pastEvents.length > 0 ? (
                                pastEvents.map((event) => (
                                    <PastEventCard key={event.id} event={event} />
                                ))
                            ) : (
                                <div className="empty-state">
                                    <p className="text-muted-foreground text-lg">
                                        No past events to show.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>

            {/* --- Newsletter / Community Section --- */}
            <section className="newsletter-section">
                {/* Top Wave */}
                <div className="top-wave">
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[50px] fill-background rotate-180" style={{ fill: 'var(--background)' }}>
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                    </svg>
                </div>

                <div className="container">
                    <div className="newsletter-content">
                        <div className="newsletter-badge">
                            <span className="w-2 h-2 rounded-full bg-joy-green animate-pulse" style={{ backgroundColor: 'var(--secondary)' }} />
                            <span className="text-xs font-bold text-primary uppercase tracking-wider">Join the inner circle</span>
                        </div>

                        <h2 className="newsletter-title">
                            Never Miss a <span className="text-primary underline decoration-wavy decoration-2 underline-offset-4" style={{ textDecoration: 'underline wavy var(--primary)', textUnderlineOffset: '4px' }}>Game Night</span>
                        </h2>
                        <p className="newsletter-text">
                            Get exclusive invites to secret events, early access to tournaments, and special community rewards delivered to your inbox.
                        </p>

                        <div className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="email-input"
                            />
                            <button className="subscribe-button">
                                Subscribe
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4 font-medium">
                            No spam, just pure joy. Unsubscribe anytime.
                        </p>
                    </div>
                </div>
            </section>

            {/* --- Footer --- */}
            <footer className="footer">
                <div className="container footer-content">
                    <div className="footer-brand">
                        <div className="footer-icon-box">
                            <Heart className="w-5 h-5 text-white fill-current" />
                        </div>
                        <span className="font-display font-bold text-lg text-foreground">Joy Juncture</span>
                    </div>
                    <p className="text-muted-foreground font-medium">
                        © 2026 Joy Juncture. Made for community.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Index;
