"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CancellationReason, RetentionOffer, CancellationState } from '@/types';
import { FadeIn } from '@/components/animations/FadeIn';
import { ReasonsCarousel } from '@/components/features/cancellation/ReasonsCarousel';
import { RetentionOffers } from '@/components/features/cancellation/RetentionOffers';
import { AnimatedButton } from '@/components/animations/AnimatedButton';

const MOCK_REASONS: CancellationReason[] = [
  { id: 'price', label: 'Muito caro', icon: 'dollar-sign', requiresText: false },
  { id: 'usage', label: 'Não uso o suficiente', icon: 'coffee', requiresText: false },
  { id: 'support', label: 'Tive problemas', icon: 'frown', requiresText: true },
  { id: 'other', label: 'Outro motivo', icon: 'help-circle', requiresText: true },
];

const MOCK_OFFERS: RetentionOffer[] = [
  {
    id: 'off_50',
    title: '50% de Desconto',
    description: 'Fique conosco e ganhe metade do preço nos próximos meses. Não perca seu histórico e dados salvos.',
    discountPercentage: 50,
    durationMonths: 3,
    ctaText: 'Aceitar 50% de Desconto',
    onAccept: async () => { /* mock */ },
  },
  {
    id: 'off_pause',
    title: 'Pausar Assinatura',
    description: 'Vai viajar ou precisa de um tempo? Pause sua conta por 2 meses sem cobranças.',
    discountPercentage: 100,
    durationMonths: 2,
    ctaText: 'Pausar minha conta',
    onAccept: async () => { /* mock */ },
  }
];

export default function CancelamentoPage() {
  const router = useRouter();
  const [state, setState] = useState<CancellationState>({
    step: 'REASONS',
    isProcessing: false,
  });

  const handleReasonSelect = (reasonId: string) => {
    setState(prev => ({ ...prev, selectedReasonId: reasonId }));
  };

  const handleContinueToOffers = () => {
    if (!state.selectedReasonId) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setState(prev => ({ ...prev, step: 'OFFERS' }));
  };

  const handleOfferAccept = async () => {
    setState(prev => ({ ...prev, isProcessing: true }));
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    router.push('/');
  };

  const handleRejectAll = async () => {
    setState(prev => ({ ...prev, isProcessing: true }));
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    router.push('/cancelamento/confirmacao');
  };

  return (
    <div className="w-full">
      {state.step === 'REASONS' && (
        <FadeIn direction="up">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Sentiremos sua falta</h1>
            <p className="text-content-muted text-lg max-w-xl mx-auto leading-relaxed">
              Para podermos melhorar, nos conte qual o principal motivo do seu cancelamento.
            </p>
          </div>
          
          <ReasonsCarousel 
            reasons={MOCK_REASONS} 
            selectedId={state.selectedReasonId}
            onSelectReason={handleReasonSelect}
          />

          {state.selectedReasonId && (
            <FadeIn delay={0.2} direction="up" duration={0.4}>
              <div className="mt-12 flex justify-center">
                <AnimatedButton 
                  onClick={handleContinueToOffers}
                  className="w-full max-w-sm"
                >
                  Continuar
                </AnimatedButton>
              </div>
            </FadeIn>
          )}
        </FadeIn>
      )}

      {state.step === 'OFFERS' && (
        <FadeIn direction="up">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Espere, temos algo para você!</h1>
            <p className="text-content-muted text-lg max-w-xl mx-auto leading-relaxed">
              Baseado no seu perfil, preparamos algumas condições especiais para que você não perca seu acesso.
            </p>
          </div>

          <RetentionOffers 
            offers={MOCK_OFFERS}
            onOfferSelect={handleOfferAccept}
            onRejectAll={handleRejectAll}
          />
          
          {state.isProcessing && (
            <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
              <div className="flex flex-col items-center">
                <svg className="animate-spin h-10 w-10 text-brand-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-content-main font-medium">Processando...</p>
              </div>
            </div>
          )}
        </FadeIn>
      )}
    </div>
  );
}
