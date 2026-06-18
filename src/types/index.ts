import { ReactNode } from 'react';
import { SwiperProps } from 'swiper/react';

export interface RetentionOffer {
  id: string;
  title: string;
  description: string;
  discountPercentage: number;
  durationMonths: number;
  ctaText: string;
  onAccept: () => Promise<void>;
}

export interface CancellationReason {
  id: string;
  label: string;
  icon: string; // Ref to lucide
  requiresText: boolean;
}

export interface CancellationState {
  step: 'REASONS' | 'OFFERS' | 'CONFIRMATION';
  selectedReasonId?: string;
  additionalFeedback?: string;
  isProcessing: boolean;
}

export interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
}

export interface OffersCarouselProps extends Partial<SwiperProps> {
  offers: RetentionOffer[];
  onOfferSelect: (offerId: string) => void;
  onRejectAll: () => void;
}
