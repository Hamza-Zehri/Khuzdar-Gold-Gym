import React from 'react';

const Card = ({ children, className = '', title, action }) => {
    return (
        <div className={`glass-panel rounded-2xl p-6 transition-all duration-300 ${className}`}>
            {(title || action) && (
                <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                    {title && (
                        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#D4AF37]">
                            {title}
                        </h3>
                    )}
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className="text-gray-200">
                {children}
            </div>
        </div>
    );
};

export default Card;
