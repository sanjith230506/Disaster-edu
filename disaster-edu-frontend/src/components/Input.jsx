import React, { forwardRef } from 'react';

const Input = forwardRef(({ className, type, ...props }, ref) => {
    return (
        <input
            type={type}
            className={`flex h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:bg-white focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50 transition-colors ${className}`}
            ref={ref}
            {...props}
        />
    );
});

Input.displayName = 'Input';

export { Input };
