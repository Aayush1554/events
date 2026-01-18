import React, { useState } from 'react';
import { X, ChevronRight, CheckCircle2, Shield, Smartphone, User, AlertTriangle, ArrowLeft } from 'lucide-react';

import './MissionRegistrationModal.css';

const MissionRegistrationModal = ({ isOpen, onClose, event }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ name: '', phone: '' });
    const [errors, setErrors] = useState({});

    if (!isOpen) return null;

    const validateStep1 = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Operative identification required";
        if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = "Valid comms channel required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (step === 1 && validateStep1()) {
            setStep(2);
        } else if (step === 2) {
            // Simulate backend registration
            setTimeout(() => {
                setStep(3);
                // toast.success("DATA ENCRYPTED & SENT"); // Toast might be broken without provider, comment or replace if needed
                console.log("Confirmed");
            }, 800);
        }
    };

    const handleBack = () => {
        if (step > 1 && step < 3) setStep(step - 1);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-container">

                {/* Header */}
                <div className="modal-header">
                    <div>
                        <h2 className="modal-step-label">
                            Step 0{step}
                        </h2>
                        <div className="modal-title">
                            {step === 1 && "Identify Yourself"}
                            {step === 2 && "Confirm Details"}
                            {step === 3 && "You're In!"}
                        </div>
                    </div>
                    {step < 3 && (
                        <button onClick={onClose} className="close-btn">
                            <X className="w-6 h-6" />
                        </button>
                    )}
                </div>

                {/* Body */}
                <div className="modal-body custom-scrollbar">

                    {/* STEP 1: FORM */}
                    {step === 1 && (
                        <div className="form-group">
                            <div className="form-group">
                                <label className="form-label">
                                    <User className="w-3 h-3" /> Full Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className={`form-input ${errors.name ? 'error' : ''}`}
                                    placeholder="Enter your full name"
                                    autoFocus
                                />
                                {errors.name && <p className="error-msg"><AlertTriangle className="w-3 h-3" /> {errors.name}</p>}
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    <Smartphone className="w-3 h-3" /> Phone Number
                                </label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                                    className={`form-input ${errors.phone ? 'error' : ''}`}
                                    placeholder="Mobile Number"
                                    maxLength={10}
                                />
                                {errors.phone && <p className="error-msg"><AlertTriangle className="w-3 h-3" /> {errors.phone}</p>}
                            </div>
                        </div>
                    )}

                    {/* STEP 2: SUMMARY */}
                    {step === 2 && (
                        <div className="summary-box">
                            <div className="summary-row">
                                <span className="summary-label">Event</span>
                                <span className="summary-value">{event.title}</span>
                            </div>
                            <div className="summary-row">
                                <span className="summary-label">Attendee</span>
                                <span className="summary-value highlight">{formData.name}</span>
                            </div>
                            <div className="summary-row">
                                <span className="summary-label">Entry Fee</span>
                                <span className="summary-value" style={{ fontSize: '1.25rem' }}>₹{event.price * 80}</span>
                            </div>
                            <div className="summary-row">
                                <span className="summary-label">Reward</span>
                                <span className="summary-value flex items-center gap-1">
                                    +{event.pointsEarned} XP
                                </span>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: SUCCESS */}
                    {step === 3 && (
                        <div className="success-container">
                            <div className="success-icon-box">
                                <CheckCircle2 className="w-10 h-10" />
                            </div>
                            <div>
                                <h3 className="success-title">Confirmed!</h3>
                                <p className="success-text">You are officially listed for this event.</p>
                            </div>
                            <div className="credentials-box">
                                <p className="form-label" style={{ justifyContent: 'center', marginBottom: '0.25rem' }}>Confirmation Sent To</p>
                                <p className="summary-value" style={{ textAlign: 'center' }}>{formData.phone}</p>
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer Actions */}
                <div className="modal-footer">
                    {step === 1 && (
                        <button
                            onClick={handleNext}
                            className="btn-primary"
                        >
                            Next Step <ChevronRight className="w-4 h-4" />
                        </button>
                    )}

                    {step === 2 && (
                        <>
                            <button
                                onClick={handleBack}
                                className="btn-secondary"
                            >
                                Edit
                            </button>
                            <button
                                onClick={handleNext}
                                className="btn-primary"
                            >
                                Confirm Entry <Shield className="w-4 h-4" />
                            </button>
                        </>
                    )}

                    {step === 3 && (
                        <div className="w-full flex gap-4 flex-col">
                            <button
                                onClick={onClose}
                                className="btn-primary"
                                style={{ backgroundColor: 'var(--secondary)' }}
                            >
                                View Ticket
                            </button>
                            <button
                                onClick={onClose}
                                className="btn-link"
                            >
                                <ArrowLeft className="w-3 h-3" /> Return to Events
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default MissionRegistrationModal;
