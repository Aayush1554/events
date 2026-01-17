import React, { useState } from 'react';
import { X, ChevronRight, CheckCircle2, Shield, Smartphone, User, AlertTriangle, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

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
                toast.success("DATA ENCRYPTED & SENT");
            }, 800);
        }
    };

    const handleBack = () => {
        if (step > 1 && step < 3) setStep(step - 1);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-full max-w-md bg-[#0a0a0a] border border-joy-green/30 relative shadow-[0_0_50px_rgba(0,255,0,0.1)] flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                    <div>
                        <h2 className="text-joy-green font-mono text-xs font-bold uppercase tracking-[0.2em] mb-1">
                            Mission Protocol // Step 0{step}
                        </h2>
                        <div className="text-white font-bold uppercase tracking-widest text-lg">
                            {step === 1 && "Identify Operative"}
                            {step === 2 && "Confirm Protocol"}
                            {step === 3 && "Protocol Initiated"}
                        </div>
                    </div>
                    {step < 3 && (
                        <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    )}
                </div>

                {/* Body */}
                <div className="p-8 space-y-6 overflow-y-auto custom-scrollbar">

                    {/* STEP 1: FORM */}
                    {step === 1 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div className="space-y-2">
                                <label className="text-xs text-joy-green font-mono uppercase tracking-widest flex items-center gap-2">
                                    <User className="w-3 h-3" /> Full Identity
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className={`w-full bg-black border ${errors.name ? 'border-joy-red' : 'border-white/20 focus:border-joy-green'} text-white p-4 outline-none transition-colors uppercase placeholder:normal-case`}
                                    placeholder="Enter your full name"
                                    autoFocus
                                />
                                {errors.name && <p className="text-joy-red text-xs font-mono flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {errors.name}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs text-joy-green font-mono uppercase tracking-widest flex items-center gap-2">
                                    <Smartphone className="w-3 h-3" /> Comms Channel
                                </label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                                    className={`w-full bg-black border ${errors.phone ? 'border-joy-red' : 'border-white/20 focus:border-joy-green'} text-white p-4 outline-none transition-colors font-mono`}
                                    placeholder="Mobile Number"
                                    maxLength={10}
                                />
                                {errors.phone && <p className="text-joy-red text-xs font-mono flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {errors.phone}</p>}
                            </div>
                        </div>
                    )}

                    {/* STEP 2: SUMMARY */}
                    {step === 2 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div className="bg-white/5 border border-white/10 p-4 space-y-3">
                                <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                                    <span className="text-white/50 uppercase">Mission</span>
                                    <span className="text-white font-bold text-right">{event.title}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                                    <span className="text-white/50 uppercase">Operative</span>
                                    <span className="text-joy-green font-mono text-right">{formData.name}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                                    <span className="text-white/50 uppercase">Entry Fee</span>
                                    <span className="text-joy-green font-bold text-lg text-right">₹{event.price * 80}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm pt-1">
                                    <span className="text-white/50 uppercase">Reward</span>
                                    <span className="text-white font-bold text-right flex items-center gap-1">
                                        +{event.pointsEarned} XP
                                    </span>
                                </div>
                            </div>
                            <p className="text-[10px] text-white/40 text-center font-mono uppercase">
                                By confirming, you agree to official mission rules & regulations.
                            </p>
                        </div>
                    )}

                    {/* STEP 3: SUCCESS */}
                    {step === 3 && (
                        <div className="text-center space-y-6 animate-in zoom-in-95 duration-500 py-4">
                            <div className="w-20 h-20 mx-auto bg-joy-green/10 rounded-full flex items-center justify-center border border-joy-green ring-4 ring-joy-green/20">
                                <CheckCircle2 className="w-10 h-10 text-joy-green" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-scary text-white uppercase mb-2">Registration Locked</h3>
                                <p className="text-white/60 text-sm">You are officially confirmed for this mission.</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded border border-white/10">
                                <p className="text-joy-green font-mono text-xs uppercase mb-1">Mission Credentials Sent To</p>
                                <p className="text-white font-bold tracking-widest">{formData.phone}</p>
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-white/10 bg-black/50 backdrop-blur flex gap-4">
                    {step === 1 && (
                        <button
                            onClick={handleNext}
                            className="w-full bg-joy-green text-black font-bold uppercase py-4 hover:bg-white transition-colors flex items-center justify-center gap-2 tracking-widest"
                        >
                            Proceed to Confirmation <ChevronRight className="w-4 h-4" />
                        </button>
                    )}

                    {step === 2 && (
                        <>
                            <button
                                onClick={handleBack}
                                className="w-1/3 bg-transparent border border-white/20 text-white/60 font-bold uppercase py-4 hover:bg-white/5 hover:text-white transition-colors tracking-widest text-sm"
                            >
                                Edit
                            </button>
                            <button
                                onClick={handleNext}
                                className="w-2/3 bg-joy-green text-black font-bold uppercase py-4 hover:bg-white transition-colors flex items-center justify-center gap-2 tracking-widest shadow-[0_0_20px_rgba(0,255,0,0.3)]"
                            >
                                Confirm Entry <Shield className="w-4 h-4" />
                            </button>
                        </>
                    )}

                    {step === 3 && (
                        <div className="w-full flex gap-4 flex-col">
                            <button
                                onClick={onClose} // Or navigate to wallet
                                className="w-full bg-white/10 text-white border border-white/10 font-bold uppercase py-3 hover:bg-white/20 transition-colors tracking-widest text-sm"
                            >
                                View Wallet
                            </button>
                            <button
                                onClick={onClose}
                                className="w-full bg-transparent text-joy-green font-bold uppercase py-2 hover:text-white transition-colors tracking-widest text-xs flex items-center justify-center gap-2"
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
