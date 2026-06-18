import { ReactNode } from 'react';
import { SmoothScrollProvider } from '@/components/animations/SmoothScrollProvider';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cancelamento | Sistema',
  description: 'Gerenciamento de assinatura',
};

export default function CancelamentoLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-surface-50 text-content-main selection:bg-brand-100 selection:text-brand-900">
        <header className="w-full p-6 flex justify-center border-b border-surface-200 bg-white">
          <div className="text-xl font-bold tracking-tight text-content-main">SISTEMA</div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-12 md:py-20">
          {children}
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
