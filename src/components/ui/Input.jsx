import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className={`mb-5 ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                <input
                    className={`w-full px-5 py-3 rounded-xl bg-white/5 border ${error ? 'border-red-500/50' : 'border-white/10'
                        } text-white placeholder-gray-600 focus:outline-none focus:border-[#FFD700] focus:ring-1 focus:ring-[#FFD700] transition-all duration-300 group-hover:border-white/20`}
                    {...props}
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#D4AF37] opacity-0 group-hover:opacity-5 pointer-events-none transition-opacity duration-300" />
            </div>
            {error && <p className="mt-1.5 text-sm text-red-400 ml-1">{error}</p>}
        </div>
    );
};

export default Input;
