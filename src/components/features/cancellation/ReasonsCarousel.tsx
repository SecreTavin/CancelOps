"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { CancellationReason } from '@/types';
import { HelpCircle, DollarSign, Frown, Coffee } from 'lucide-react';

interface ReasonsCarouselProps {
  reasons: CancellationReason[];
  onSelectReason: (reasonId: string) => void;
  selectedId?: string;
}

const iconMap: Record<string, React.ReactNode> = {
  'dollar-sign': <DollarSign className="w-8 h-8 text-brand-500 mb-3" />,
  'frown': <Frown className="w-8 h-8 text-brand-500 mb-3" />,
  'coffee': <Coffee className="w-8 h-8 text-brand-500 mb-3" />,
  'help-circle': <HelpCircle className="w-8 h-8 text-brand-500 mb-3" />
};

export function ReasonsCarousel({ reasons, onSelectReason, selectedId }: ReasonsCarouselProps) {
  return (
    <div className="w-full max-w-md mx-auto py-4">
      <Swiper
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={16}
        slidesPerView={1.2}
        centeredSlides={false}
        pagination={{ clickable: true, dynamicBullets: true }}
        breakpoints={{
          640: { slidesPerView: 2.2 },
        }}
        className="pb-10 px-2"
      >
        {reasons.map((reason) => (
          <SwiperSlide key={reason.id} className="h-auto">
            <button
              onClick={() => onSelectReason(reason.id)}
              className={`w-full h-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex flex-col items-start ${
                selectedId === reason.id 
                  ? 'border-brand-500 bg-brand-50 shadow-md transform -translate-y-1' 
                  : 'border-surface-200 bg-white hover:border-brand-100 hover:shadow-sm'
              }`}
              aria-pressed={selectedId === reason.id}
            >
              {iconMap[reason.icon] || <HelpCircle className="w-8 h-8 text-brand-500 mb-3" />}
              <span className="font-semibold text-content-main text-lg">{reason.label}</span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
