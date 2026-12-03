import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download, SlidersHorizontal, X } from 'lucide-react';
import type { TurtlePhoto } from '../data/turtleGallery';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  photos: TurtlePhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onEditInStudio: (photo: TurtlePhoto) => void;
  onDownloadOriginal: (photo: TurtlePhoto) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
  onEditInStudio,
  onDownloadOriginal,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (!isOpen || !activePhoto || activeIndex === null) {
    return null;
  }

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % photos.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
      className="fixed inset-0 z-50 flex flex-col bg-zinc-950/95 text-zinc-100 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-6 border-b border-zinc-800 px-6 py-4">
        <div className="min-w-0">
          <p className="truncate font-display text-base font-semibold tracking-tight text-white">
            {activePhoto.title}
          </p>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span>{activePhoto.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{activePhoto.lensSpec}</span>
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onEditInStudio(activePhoto);
              onClose();
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Открыть в студии
          </button>

          <button
            type="button"
            onClick={() => onDownloadOriginal(activePhoto)}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-600 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Скачать
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-white shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 md:p-10">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Предыдущий кадр"
          className="absolute left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-zinc-100 transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 md:left-8"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex max-h-full max-w-5xl items-center justify-center">
          <ResilientImage
            src={activePhoto.src}
            alt={activePhoto.alt}
            title={activePhoto.title}
            className="max-h-[75vh] w-auto rounded-xl object-contain shadow-2xl"
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Следующий кадр"
          className="absolute right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-zinc-100 transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 md:right-8"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="border-t border-zinc-800 px-6 py-3 text-center text-xs text-zinc-400">
        <span>{activePhoto.story}</span>
      </div>
    </div>
  );
}
