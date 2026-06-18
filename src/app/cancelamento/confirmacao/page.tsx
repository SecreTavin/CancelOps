"use client";

import { useRef } from 'react';
import { gsap } from '@/utils/gsap';
import { useGSAP } from '@gsap/react';
import { AnimatedButton } from '@/components/animations/AnimatedButton';
import { useRouter } from 'next/navigation';
import { CheckCircle } from 'lucide-react';

export default function ConfirmacaoPage() {
  const container = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);
  const router = useRouter();

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(
      container.current,
      { autoAlpha: 0, scale: 0.95 },
      { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power3.out' }
    );

    if (iconRef.current) {
      tl.fromTo(
        iconRef.current,
        { scale: 0, rotation: -45 },
        { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(1.7)' },
        "-=0.2"
      );
    }
  }, { scope: container });

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[50vh]" style={{ visibility: 'hidden' }} ref={container}>
      <CheckCircle ref={iconRef} className="w-24 h-24 text-danger-500 mb-8" strokeWidth={1.5} />
      
      <h1 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-center">Assinatura Cancelada</h1>
      <p className="text-content-muted text-lg max-w-lg mx-auto text-center leading-relaxed mb-10">
        Sua assinatura foi cancelada com sucesso. Você ainda terá acesso aos recursos premium até o final do período vigente.
      </p>

      <AnimatedButton variant="ghost" onClick={() => router.push('/')}>
        Voltar para a página inicial
      </AnimatedButton>
    </div>
  );
}
