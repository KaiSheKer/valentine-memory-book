'use client';

import { useEffect, useRef } from 'react';

interface SwipeCallbacks {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export function useSwipe({ onSwipeLeft, onSwipeRight }: SwipeCallbacks) {
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const minSwipeDistance = 50;

  useEffect(() => {
    function handleTouchStart(e: TouchEvent) {
      touchStartX.current = e.changedTouches[0].screenX;
    }

    function handleTouchEnd(e: TouchEvent) {
      touchEndX.current = e.changedTouches[0].screenX;
      handleSwipe();
    }

    function handleSwipe() {
      const distance = touchStartX.current - touchEndX.current;

      if (Math.abs(distance) < minSwipeDistance) return;

      if (distance > 0) {
        onSwipeLeft?.();
      } else {
        onSwipeRight?.();
      }
    }

    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onSwipeLeft, onSwipeRight]);
}
