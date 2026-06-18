# Documento de Arquitetura Técnica

**Projeto:** Melhorias de UI/UX e Responsividade - Sistema de Cancelamento  
**Referência:** PRD `01_prd.md`  
**Data:** 18 de junho de 2026  
**Status:** Aprovado para Desenvolvimento  

---

## 1. Stack Tecnológico
Baseando-se no ecossistema atual do projeto, a stack adotada será:
- **Framework Base:** Next.js (App Router) + React 19
- **Linguagem:** TypeScript (Strict Mode)
- **Estilização:** Tailwind CSS
- **Motor de Animação:** GSAP (GreenSock Animation Platform)
- **Carrossel Interativo:** Swiper (versão para React)
- **Smooth Scroll:** `@studio-freight/lenis` (ou pacote equivalente oficial `lenis`)
- **Ícones:** `lucide-react` (já presente)

## 2. Estrutura de Diretórios Proposta
A arquitetura de pastas dentro de `src/` será adaptada para isolar a lógica de animações e as novas bibliotecas:

```text
src/
├── app/
│   └── cancelamento/
│       ├── layout.tsx         # Inclui o Provedor do Lenis e configurações globais
│       ├── page.tsx           # Tela inicial de retenção/cancelamento
│       └── confirmacao/
│           └── page.tsx       # Tela de sucesso com animações de conclusão
├── components/
│   ├── animations/
│   │   ├── SmoothScrollProvider.tsx  # Wrapper do Lenis
│   │   ├── FadeIn.tsx                # Componente HOC/Wrapper para GSAP
│   │   └── AnimatedButton.tsx        # Botão com micro-interações GSAP
│   ├── features/
│   │   ├── cancellation/
│   │   │   ├── ReasonsCarousel.tsx   # Utiliza Swiper para motivos
│   │   │   └── RetentionOffers.tsx   # Utiliza Swiper para ofertas
│   └── ui/
├── hooks/
│   └── useIsomorphicLayoutEffect.ts  # Hook seguro para GSAP no Next.js (SSR)
├── types/
│   └── index.ts               # Contratos e Interfaces da arquitetura
└── utils/
    └── gsap.ts                # Registro de plugins e configurações base do GSAP
```

## 3. Contratos e Tipagens (TypeScript)
Abaixo estão as assinaturas e interfaces principais para garantir segurança de tipos e previsibilidade na integração entre o backend de retenção e as interfaces com Swiper/GSAP.

### 3.1 Contratos de Dados
```typescript
// src/types/index.ts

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
  icon: string; // Referência ao Lucide Icon
  requiresText: boolean;
}

export interface CancellationState {
  step: 'REASONS' | 'OFFERS' | 'CONFIRMATION';
  selectedReasonId?: string;
  additionalFeedback?: string;
  isProcessing: boolean;
}
```

### 3.2 Contratos de Componentes
```typescript
import { ReactNode } from 'react';
import { SwiperProps } from 'swiper/react';

// Wrapper para animações GSAP
export interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
}

// Assinatura do componente de Carrossel de Ofertas (Swiper)
export interface OffersCarouselProps extends Partial<SwiperProps> {
  offers: RetentionOffer[];
  onOfferSelect: (offerId: string) => void;
  onRejectAll: () => void;
}
```

## 4. Plano de Rotas e Navegação (App Router)
O fluxo de cancelamento deve ser tratado como uma jornada fluida de "Single Page Application", utilizando layouts para preservar o estado de rolagem e as animações entre passos.

1. **`/cancelamento`**: 
   - Carrega o `SmoothScrollProvider` (Lenis).
   - Apresenta o slider de motivos (`ReasonsCarousel.tsx`).
   - Após seleção do motivo, transiciona via GSAP para as ofertas.
2. **`/cancelamento/ofertas`** (opcional via URL ou renderização condicional na mesma página):
   - Exibe os `RetentionOffers.tsx` em formato de swiper interativo (focado em mobile).
3. **`/cancelamento/confirmacao`**:
   - Página exibida apenas após o disparo bem-sucedido da requisição (Mock ou API real). 
   - Executa a animação GSAP de "Sucesso" (check-mark).

## 5. Práticas Arquiteturais de UX
- **GSAP em SSR (Next.js):** Utilizar `gsap.context()` ou o `@gsap/react` hook (`useGSAP`) para evitar vazamento de memória e conflitos com o DOM Server-Side.
- **Lenis em Layout:** O `requestAnimationFrame` do Lenis será gerenciado em um componente Client Side (`"use client"`) isolado que engloba os `children` no `layout.tsx`.
- **Acessibilidade de Animação:** Verificar uso da *media query* `prefers-reduced-motion: reduce` e atrelar ao contexto do GSAP para anular transições instantaneamente, obedecendo ao requisito não funcional de A11y.
