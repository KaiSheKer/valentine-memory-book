'use client';

import Image from 'next/image';
import { Photo } from '@/types/photo';

interface PhotoDisplayProps {
  photo: Photo;
  index: number;
}

export default function PhotoDisplay({ photo, index }: PhotoDisplayProps) {
  const rotations = ['photo-rotate-neg', 'photo-rotate-pos', 'photo-rotate-none'];
  const rotation = rotations[index % 3];

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto px-6 py-12">
      {/* 日期印章 */}
      <div className="mb-6">
        <div className="date-stamp text-lg">
          📷 {photo.date}
        </div>
      </div>

      {/* 照片区域 */}
      <div className={`film-frame ${rotation} transition-transform duration-500 hover:scale-105`}>
        <div className="relative w-full h-[50vh] min-h-[300px] max-h-[600px] md:h-[60vh] md:min-h-[400px]">
          <Image
            src={photo.image}
            alt={photo.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            priority={index < 3}
          />
        </div>
      </div>

      {/* 装饰线 */}
      <div className="decorative-line w-64 my-10"></div>

      {/* 文字区域 */}
      <div className="max-w-xl text-center space-y-4">
        {/* 标题 */}
        <h2 className="font-handwriting text-3xl text-amber-900 leading-relaxed">
          ☁️ {photo.title}
        </h2>

        {/* 故事 */}
        <div className="paper-texture bg-amber-50/50 rounded-lg p-6 shadow-sm">
          <p className="text-lg leading-loose text-gray-800 whitespace-pre-line">
            📝 {photo.story}
          </p>
        </div>
      </div>
    </div>
  );
}
