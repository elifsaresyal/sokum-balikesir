import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  priority?: boolean;
}

export function ArchivalImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  priority = false,
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE8DF] to-[#E2DBD0] p-6 text-center text-[#57534E] dark:from-[#26221F] dark:to-[#1C1917] dark:text-[#A8A29E] ${className}`}
      >
        <ImageOff className="mb-2 h-6 w-6 opacity-60" aria-hidden="true" />
        <span className="font-serif text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB]">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">Arşiv Görseli</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
