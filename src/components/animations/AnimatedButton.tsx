"use client";

import { useRef, ButtonHTMLAttributes } from 'react';
import { gsap } from '@/utils/gsap';

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'destructive' | 'ghost';
  isLoading?: boolean;
}

export function AnimatedButton({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  ...props 
}: AnimatedButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const baseClasses = "relative overflow-hidden rounded-xl py-3 px-6 font-medium transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-none flex items-center justify-center";
  
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600 focus:ring-brand-500",
    destructive: "bg-danger-500 text-white hover:bg-danger-600 focus:ring-danger-500",
    ghost: "bg-danger-50 text-danger-500 hover:bg-danger-100 focus:ring-danger-500",
  };

  const handleMouseEnter = () => {
    if (isLoading || props.disabled) return;
    gsap.to(buttonRef.current, { scale: 1.02, duration: 0.2, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    if (isLoading || props.disabled) return;
    gsap.to(buttonRef.current, { scale: 1, duration: 0.2, ease: 'power2.out' });
  };

  const handleMouseDown = () => {
    if (isLoading || props.disabled) return;
    gsap.to(buttonRef.current, { scale: 0.95, duration: 0.1, ease: 'power2.out' });
  };

  const handleMouseUp = () => {
    if (isLoading || props.disabled) return;
    gsap.to(buttonRef.current, { scale: 1.02, duration: 0.1, ease: 'power2.out' });
  };

  return (
    <button
      ref={buttonRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      className={`${baseClasses} ${variants[variant]} ${props.disabled || isLoading ? 'opacity-70 cursor-not-allowed' : ''} ${className}`}
      {...props}
    >
      <span className={isLoading ? 'invisible' : 'visible flex items-center gap-2'}>
        {children}
      </span>
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </span>
      )}
    </button>
  );
}
