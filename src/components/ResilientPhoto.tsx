import {useState} from 'react';
import {isSafeImageUrl} from '../types/letter';

interface ResilientPhotoProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
}

export function ResilientPhoto({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[3/4]',
}: ResilientPhotoProps) {
  const [failed, setFailed] = useState(false);
  const safeSrc = isSafeImageUrl(src) ? src.trim() : '';

  if (!safeSrc || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAE3D5] text-[#6C5A53] px-6 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          className="mb-3 text-[#7A2E2E]/70"
          aria-hidden="true"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span className="font-editorial italic text-base text-[#2B211E]/80 max-w-[22ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
