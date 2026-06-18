# Design System & Guia Visual

**Projeto:** Melhorias de UI/UX e Responsividade - Sistema de Cancelamento  
**Referência:** PRD (`01_prd.md`) e Arquitetura (`02_arquitetura.md`)  
**Data:** 18 de junho de 2026  
**Status:** Definido  
**Autor:** Especialista em UI/UX (GitHub Copilot)

---

## 1. Princípios de Design (UI/UX)
O fluxo de cancelamento deve reduzir a ansiedade do usuário. Para isso, o design será fundamentado nos seguintes princípios:
- **Calma e Clareza:** Cores neutras com pontos focais suaves para não gerar pânico ou confusão.
- **Feedback Tátil e Visual:** Micro-interações em botões e inputs (utilizando GSAP e Tailwind) para confirmar cada ação.
- **Progressão Fluida:** Ausência de cortes secos; as transições entre motivos de cancelamento e ofertas de retenção devem deslizar suavemente.

## 2. Paleta de Cores (Tailwind CSS)
A paleta foi desenhada para guiar a atenção e acalmar o usuário, isolando a "ação destrutiva" (cancelar) de ações positivas (reter).

```javascript
// tailwind.config.ts (Extensão de Cores)
theme: {
  extend: {
    colors: {
      brand: {
        50: '#f0fdfa',
        100: '#ccfbf1',
        500: '#14b8a6', // Primary: Ação de retenção (Teal - transmite calma e segurança)
        600: '#0d9488', // Primary Hover
        900: '#134e4a',
      },
      danger: {
        50: '#fef2f2',
        500: '#ef4444', // Destructive: Ação de cancelar
        600: '#dc2626', // Destructive Hover
      },
      surface: {
        50: '#f8fafc', // Fundo principal da página (Slate muito claro)
        100: '#f1f5f9', // Fundo de cards (Swiper)
        200: '#e2e8f0', // Bordas sutis
      },
      content: {
        main: '#0f172a', // Texto principal (Slate 900)
        muted: '#64748b', // Texto secundário (Slate 500)
      }
    }
  }
}
```

## 3. Tipografia
Foco absoluto em legibilidade nas telas mobile (Mobile-First). Recomendamos a utilização da fonte **Inter** ou equivalente do Google Fonts (`next/font/google`).

- **Font Family Base:** `'Inter', sans-serif`
- **Títulos (H1, H2):** Peso `Semibold` ou `Bold` (600/700), cor `content.main`. O tracking (espaçamento entre letras) deve ser levemente reduzido (`tracking-tight`).
- **Corpo de Texto (p, span):** Peso `Regular` (400), cor `content.muted`, altura de linha relaxada (`leading-relaxed` para melhor legibilidade nos termos de cancelamento).

## 4. Componentes Visuais e Swiper (Cards)
O layout é dominado por modais e carrosséis.

### Cards de Retenção (Swiper Slide)
- **Bordas:** `rounded-2xl` (suavidade).
- **Sombra:** `shadow-sm` no estado normal, subindo para `shadow-md` + transformação `translate-y-[-2px]` (via hover do Tailwind) para o card ativo.
- **Fundo:** Branco sólido (`bg-white`) sobre o fundo `surface.50`.

### Botões (AnimatedButton)
- **Primário (Aceitar Oferta):** `bg-brand-500 text-white rounded-xl py-3 px-6 font-medium`.
- **Secundário/Destrutivo (Seguir Cancelamento):** Estilo fantasma (ghost) ou outline para reduzir a proeminência: `text-danger-500 bg-danger-50 hover:bg-danger-100 rounded-xl py-3 px-6`.

## 5. Diretrizes de Animação (GSAP + Lenis)
As durações visam um balanço entre percepção de performance e elegância.

- **Duração Base (Micro-interações):** `0.2s` a `0.3s` (ease-out).
- **Duração de Entrada (Fade/Slide in de Modais e Pages):** `0.5s` a `0.6s` com o easing característico do GSAP `power2.out` ou `expo.out`.
- **Staggering (Listas/Motivos):** Quando exibir a lista de motivos de cancelamento, utilizar um intervalo (`stagger`) de `0.05s` entre os itens para um efeito "cascata" suave.
- **Lenis (Rolagem):** Configuração sugerida no provider:
  ```javascript
  {
    lerp: 0.1, // Suavidade da rolagem (1 é instantâneo, 0 é parado)
    duration: 1.2,
    smoothWheel: true,
  }
  ```

## 6. Acessibilidade Visual (A11y)
- **Contraste:** A cor `content.muted` sobre fundos brancos/claros deve respeitar o ratio de contraste mínimo de 4.5:1 (WCAG AA).
- **Focus Ring:** Todo elemento interativo do Swiper e links deve ter `focus:ring-2 focus:ring-brand-500 focus:outline-none`.
- **Motion Reduction:** Regras de CSS global `media (prefers-reduced-motion: reduce)` serão mapeadas para desativar as durações de transição.
