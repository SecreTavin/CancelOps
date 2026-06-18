"use client";

import { useRef } from 'react';
import { gsap } from '@/utils/gsap';
import { FadeInProps } from '@/types';
import { useGSAP } from '@gsap/react';

export function FadeIn({ children, delay = 0, direction = 'up', duration = 0.5 }: FadeInProps) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      gsap.set(container.current, { autoAlpha: 1, x: 0, y: 0 });
      return;
    }

    const yOffset = direction === 'up' ? 30 : direction === 'down' ? -30 : 0;
    const xOffset = direction === 'left' ? 30 : direction === 'right' ? -30 : 0;

    gsap.fromTo(
      container.current,
      { autoAlpha: 0, y: yOffset, x: xOffset },
      {
        autoAlpha: 1,
        y: 0,
        x: 0,
        duration,
        delay,
        ease: 'power2.out',
      }
    );
  }, { scope: container });

  return (
    <div ref={container} style={{ visibility: 'hidden' }}>
      {children}
    </div>
  );
}
