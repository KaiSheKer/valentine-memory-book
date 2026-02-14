'use client';

import { useState, useEffect, useRef } from 'react';
import { Music, Music2, X } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          const fadeIn = setInterval(() => {
            if (audio.volume < volume) {
              audio.volume = Math.min(audio.volume + 0.05, volume);
            } else {
              clearInterval(fadeIn);
            }
          }, 100);

          setIsPlaying(true);
          return () => clearInterval(fadeIn);
        })
        .catch((error) => {
          console.log('自动播放被阻止，需要用户交互:', error);
        });
    }
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/background-music.mp3"
        loop
        playsInline
      />
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        <button
          onClick={togglePlay}
          className="p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all"
          aria-label={isPlaying ? '暂停音乐' : '播放音乐'}
        >
          {isPlaying ? (
            <Music className="w-5 h-5 text-amber-700" />
          ) : (
            <Music2 className="w-5 h-5 text-gray-600" />
          )}
        </button>
      </div>
    </>
  );
}
