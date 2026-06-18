"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import { OffersCarouselProps } from '@/types';
import { AnimatedButton } from '@/components/animations/AnimatedButton';
import { CheckCircle2 } from 'lucide-react';

export function RetentionOffers({ offers, onOfferSelect, onRejectAll, ...swiperProps }: OffersCarouselProps) {
  return (
    <div className="w-full max-w-sm mx-auto relative">
      <Swiper
        effect={'cards'}
        grabCursor={true}
        modules={[EffectCards, A11y]}
        className="w-full h-[400px]"
        {...swiperProps}
      >
        {offers.map((offer) => (
          <SwiperSlide key={offer.id} className="bg-white rounded-2xl shadow-lg border border-surface-200 p-6 flex flex-col justify-between">
            <div>
              <div className="bg-brand-50 text-brand-600 font-semibold px-3 py-1 rounded-full text-sm inline-block mb-4">
                Oferta Exclusiva
              </div>
              <h3 className="text-2xl font-bold text-content-main mb-2 tracking-tight">{offer.title}</h3>
              <p className="text-content-muted leading-relaxed mb-6">{offer.description}</p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-sm text-content-main">
                  <CheckCircle2 className="w-5 h-5 text-brand-500 mr-2" />
                  {offer.discountPercentage}% de desconto
                </li>
                <li className="flex items-center text-sm text-content-main">
                  <CheckCircle2 className="w-5 h-5 text-brand-500 mr-2" />
                  Garantido por {offer.durationMonths} meses
                </li>
              </ul>
            </div>
            
            <AnimatedButton 
              variant="primary" 
              className="w-full"
              onClick={() => onOfferSelect(offer.id)}
            >
              {offer.ctaText}
            </AnimatedButton>
          </SwiperSlide>
        ))}
      </Swiper>
      
      <div className="mt-8 text-center">
        <button 
          onClick={onRejectAll}
          className="text-sm font-medium text-content-muted hover:text-danger-500 transition-colors underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-danger-500 rounded px-2 py-1"
        >
          Não tenho interesse, quero cancelar
        </button>
      </div>
    </div>
  );
}
