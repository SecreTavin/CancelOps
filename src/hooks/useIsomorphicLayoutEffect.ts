import { useEffect, useLayoutEffect } from 'react';

// Use useLayoutEffect only on client side
export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;
