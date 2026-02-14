'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentIndex: number;
  totalPhotos: number;
  onPrevious: () => void;
  onNext: () => void;
}

export default function Navigation({
  currentIndex,
  totalPhotos,
  onPrevious,
  onNext,
}: NavigationProps) {
  return (
    <div className="fixed bottom-8 left-0 right-0 flex justify-center items-center gap-8 z-40">
      <button
        onClick={onPrevious}
        disabled={currentIndex === 0}
        className="p-4 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 active:scale-95"
        aria-label="上一张"
      >
        <ChevronLeft className="w-6 h-6 text-gray-700" />
      </button>

      <div className="text-lg font-serif text-gray-700 bg-white/80 backdrop-blur-sm px-6 py-2 rounded-full shadow-sm">
        {currentIndex + 1} / {totalPhotos}
      </div>

      <button
        onClick={onNext}
        disabled={currentIndex === totalPhotos - 1}
        className="p-4 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 active:scale-95"
        aria-label="下一张"
      >
        <ChevronRight className="w-6 h-6 text-gray-700" />
      </button>
    </div>
  );
}
