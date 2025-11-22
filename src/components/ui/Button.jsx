import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({
    children,
    variant = 'primary',
    className = '',
    isLoading = false,
    disabled = false,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";

    const variants = {
        primary: "bg-gradient-to-r from-[#FFD700] to-[#D4AF37] text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:brightness-110 border border-transparent",
        secondary: "bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 backdrop-blur-sm",
        danger: "bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 hover:border-red-500/50",
        ghost: "bg-transparent text-gray-400 hover:text-[#FFD700] hover:bg-white/5"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {children}
        </button>
    );
};

export default Button;
