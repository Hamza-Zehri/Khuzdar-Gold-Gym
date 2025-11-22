import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGym } from '../context/GymContext';
import { Fingerprint, CheckCircle, XCircle, Clock, LogOut, Lock } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Biometric = () => {
    const navigate = useNavigate();
    const { members, markAttendance, login } = useGym();
    const [inputId, setInputId] = useState('');
    const [status, setStatus] = useState('idle'); // idle, success, error
    const [scannedMember, setScannedMember] = useState(null);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showExitModal, setShowExitModal] = useState(false);
    const [adminPassword, setAdminPassword] = useState('');
    const [exitError, setExitError] = useState('');
    const inputRef = useRef(null);

    // Keep focus on input for scanner
    useEffect(() => {
        const interval = setInterval(() => {
            if (!showExitModal && inputRef.current) inputRef.current.focus();
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, [showExitModal]);

    const handleScan = (e) => {
        e.preventDefault();

        // Check against biometricId, CNIC, Phone, or ID
        const member = members.find(m =>
            (m.biometricId && m.biometricId === inputId) ||
            m.cnic === inputId ||
            m.phone === inputId ||
            m.id === inputId
        );

        if (member) {
            markAttendance(member.id, 'biometric');
            setScannedMember(member);
            setStatus('success');
            setInputId('');

            // Reset after 3 seconds
            setTimeout(() => {
                setStatus('idle');
                setScannedMember(null);
            }, 3000);
        } else {
            setStatus('error');
            setInputId('');
            setTimeout(() => setStatus('idle'), 2000);
        }
    };

    const handleExit = (e) => {
        e.preventDefault();
        // Attempt login with "admin" username (assuming single admin for now)
        // In a real app, we might ask for username too, but user asked for "password"
        if (login('admin', adminPassword)) {
            navigate('/');
        } else {
            setExitError('Incorrect password');
            setAdminPassword('');
        }
    };

    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
            {/* Exit Button */}
            <div className="absolute top-6 right-6 z-50">
                <button
                    onClick={() => setShowExitModal(true)}
                    className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors bg-black/50 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 hover:border-red-500/50"
                >
                    <LogOut size={18} />
                    <span className="text-sm font-medium">Exit Kiosk</span>
                </button>
            </div>

            {/* Exit Modal */}
            {showExitModal && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-[#141414] border border-white/10 rounded-2xl p-8 w-full max-w-sm shadow-2xl relative">
                        <h3 className="text-xl font-bold text-white mb-2">Admin Access Required</h3>
                        <p className="text-gray-400 text-sm mb-6">Enter password to exit Kiosk mode.</p>

                        <form onSubmit={handleExit} className="space-y-4">
                            <Input
                                type="password"
                                placeholder="Admin Password"
                                value={adminPassword}
                                onChange={(e) => setAdminPassword(e.target.value)}
                                error={exitError}
                                autoFocus
                                icon={Lock}
                            />
                            <div className="flex space-x-3">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="flex-1"
                                    onClick={() => {
                                        setShowExitModal(false);
                                        setAdminPassword('');
                                        setExitError('');
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" className="flex-1">
                                    Confirm Exit
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-50"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent opacity-50"></div>

            {/* Main Content */}
            <div className="z-10 w-full max-w-md text-center p-8">
                <div className="mb-12">
                    <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#FFD700] to-[#D4AF37] mb-4 tracking-widest drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">
                        KHUZDAR<br />GOLD GYM
                    </h1>
                    <div className="flex items-center justify-center space-x-3 text-gray-400 bg-white/5 py-2 px-6 rounded-full inline-flex backdrop-blur-sm border border-white/10">
                        <Clock size={20} className="text-[#FFD700]" />
                        <span className="text-xl font-mono font-medium text-white">{currentTime.toLocaleTimeString()}</span>
                    </div>
                </div>

                <div className={`transition-all duration-500 transform ${status === 'idle' ? 'scale-100' : 'scale-105'}`}>
                    {status === 'idle' && (
                        <div className="animate-pulse relative group cursor-pointer" onClick={() => inputRef.current.focus()}>
                            <div className="absolute inset-0 bg-[#FFD700] rounded-full blur-[50px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
                            <div className="w-56 h-56 mx-auto rounded-full border-4 border-white/10 flex items-center justify-center bg-black/50 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:border-[#FFD700]/30 transition-colors">
                                <Fingerprint size={100} className="text-gray-600 group-hover:text-[#FFD700] transition-colors duration-500" />
                                <XCircle size={100} className="text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                            </div>
                            <p className="mt-8 text-2xl text-red-500 font-bold">Member Not Found</p>
                            <p className="text-gray-500 mt-2">Please try again or contact admin</p>
                        </div>
                    )}
                </div>

                {/* Hidden Input for Scanner */}
                <form onSubmit={handleScan} className="opacity-0 absolute top-0 left-0 pointer-events-none">
                    <input
                        ref={inputRef}
                        value={inputId}
                        onChange={(e) => setInputId(e.target.value)}
                        autoFocus
                        autoComplete="off"
                    />
                </form>

                <div className="fixed bottom-8 left-0 w-full text-center">
                    <p className="text-xs text-gray-600 uppercase tracking-[0.2em]">System Active • Ready to Scan</p>
                </div>
            </div>
        </div>
    );
};

export default Biometric;
