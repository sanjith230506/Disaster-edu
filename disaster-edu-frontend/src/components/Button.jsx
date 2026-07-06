import React from 'react';

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}) {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-primary text-white hover:bg-primary-hover shadow-sm shadow-primary/25",
        emergency: "bg-emergency text-white hover:bg-emergency-hover shadow-sm shadow-emergency/25",
        safe: "bg-safe text-white hover:bg-emerald-600 shadow-sm shadow-safe/25",
        warning: "bg-warning text-white hover:bg-amber-600 shadow-sm shadow-warning/25",
        outline: "border-2 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50",
        ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5 text-base",
        lg: "px-6 py-3 text-lg",
        icon: "p-2.5"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
