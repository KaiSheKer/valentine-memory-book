'use client';

import { useState, useEffect } from 'react';
import { Photo } from '@/types/photo';
import { parsePhotosFromCSV } from '@/lib/parseCSV';
import { useSwipe } from '@/hooks/useSwipe';
import MusicPlayer from '@/components/MusicPlayer';
import PhotoDisplay from '@/components/PhotoDisplay';
import Navigation from '@/components/Navigation';

export default function Home() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadPhotos() {
      const loadedPhotos = await parsePhotosFromCSV();
      if (loadedPhotos.length > 0) {
        setPhotos(loadedPhotos);
      }
      setIsLoading(false);
    }
    loadPhotos();
  }, []);

  useEffect(() => {
    function handleKeyPress(event: KeyboardEvent) {
      if (event.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
      } else if (event.key === 'ArrowRight' && currentIndex < photos.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, photos]);

  useSwipe({
    onSwipeLeft: () => {
      if (currentIndex < photos.length - 1) {
        handleNext();
      }
    },
    onSwipeRight: () => {
      if (currentIndex > 0) {
        handlePrevious();
      }
    },
  });

  function handlePrevious() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleNext() {
    if (currentIndex < photos.length - 1) {
      setCurrentIndex(currentIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">📷</div>
          <p className="font-handwriting text-2xl text-gray-600">正在加载回忆...</p>
        </div>
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <p className="font-handwriting text-2xl text-gray-600 mb-4">
            还没有照片呢
          </p>
          <p className="text-sm text-gray-500">
            请先上传照片到 public/photos/ 文件夹，并编辑 public/photos.csv
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="film-noise vignette min-h-screen pb-24">
      <MusicPlayer />
      <PhotoDisplay
        photo={photos[currentIndex]}
        index={currentIndex}
      />
      <Navigation
        currentIndex={currentIndex}
        totalPhotos={photos.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </main>
  );
}
