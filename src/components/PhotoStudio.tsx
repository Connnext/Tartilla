import { useEffect, useRef, useState } from 'react';
import { Download, FlipHorizontal2, RotateCcw, Upload } from 'lucide-react';
import type { TurtlePhoto } from '../data/turtleGallery';

interface StudioAdjustments {
  brightness: number;
  contrast: number;
  saturation: number;
  warmth: number;
  grain: number;
  grayscale: boolean;
  flipped: boolean;
  showFrame: boolean;
  caption: string;
}

interface PresetOption {
  id: string;
  label: string;
  values: Partial<StudioAdjustments>;
}

const PRESETS: PresetOption[] = [
  {
    id: 'original',
    label: 'Оригинал',
    values: {
      brightness: 100,
      contrast: 100,
      saturation: 100,
      warmth: 0,
      grain: 0,
      grayscale: false,
    },
  },
  {
    id: 'golden-hour',
    label: 'Золотой час',
    values: {
      brightness: 106,
      contrast: 108,
      saturation: 118,
      warmth: 24,
      grain: 8,
      grayscale: false,
    },
  },
  {
    id: 'coastal-film',
    label: 'Пляжная плёнка',
    values: {
      brightness: 103,
      contrast: 112,
      saturation: 92,
      warmth: 12,
      grain: 18,
      grayscale: false,
    },
  },
  {
    id: 'azure-noon',
    label: 'Яркий полдень',
    values: {
      brightness: 108,
      contrast: 105,
      saturation: 126,
      warmth: 6,
      grain: 0,
      grayscale: false,
    },
  },
  {
    id: 'leica-mono',
    label: 'Монохром',
    values: {
      brightness: 102,
      contrast: 122,
      saturation: 0,
      warmth: 0,
      grain: 14,
      grayscale: true,
    },
  },
];

interface PhotoStudioProps {
  photos: TurtlePhoto[];
  selectedPhoto: TurtlePhoto;
  onSelectPhoto: (photo: TurtlePhoto) => void;
}

export function PhotoStudio({
  photos,
  selectedPhoto,
  onSelectPhoto,
}: PhotoStudioProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [customImageSrc, setCustomImageSrc] = useState<string | null>(null);
  const [customImageName, setCustomImageName] = useState<string>('');
  const [activePreset, setActivePreset] = useState<string>('original');
  const [exportFormat, setExportFormat] = useState<'png' | 'jpeg'>('png');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<boolean>(false);

  const [adjustments, setAdjustments] = useState<StudioAdjustments>({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    warmth: 0,
    grain: 0,
    grayscale: false,
    flipped: false,
    showFrame: true,
    caption: selectedPhoto.defaultCaption,
  });

  useEffect(() => {
    setCustomImageSrc(null);
    setCustomImageName('');
    setAdjustments((prev) => ({
      ...prev,
      caption: selectedPhoto.defaultCaption,
    }));
  }, [selectedPhoto]);

  const activeSource = customImageSrc || selectedPhoto.src;

  useEffect(() => {
    let cancelled = false;
    setIsLoaded(false);
    setLoadError(false);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = activeSource;

    img.onload = () => {
      if (cancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const maxWidth = 1400;
      const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
      const imgW = Math.round(img.naturalWidth * scale);
      const imgH = Math.round(img.naturalHeight * scale);

      const framePad = adjustments.showFrame ? Math.round(imgW * 0.045) : 0;
      const bottomPad = adjustments.showFrame ? Math.round(imgW * 0.13) : 0;

      canvas.width = imgW + framePad * 2;
      canvas.height = imgH + framePad + bottomPad;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      const filterParts = [
        `brightness(${adjustments.brightness}%)`,
        `contrast(${adjustments.contrast}%)`,
        `saturate(${adjustments.saturation}%)`,
      ];
      if (adjustments.grayscale) {
        filterParts.push('grayscale(100%)');
      }
      if (adjustments.warmth > 0) {
        filterParts.push(`sepia(${Math.min(adjustments.warmth, 60)}%)`);
      }
      ctx.filter = filterParts.join(' ');

      if (adjustments.flipped) {
        ctx.translate(framePad + imgW, framePad);
        ctx.scale(-1, 1);
        ctx.drawImage(img, 0, 0, imgW, imgH);
      } else {
        ctx.drawImage(img, framePad, framePad, imgW, imgH);
      }
      ctx.restore();

      if (adjustments.warmth > 0 && !adjustments.grayscale) {
        ctx.save();
        ctx.fillStyle = `rgba(245, 158, 11, ${(adjustments.warmth / 100) * 0.18})`;
        ctx.fillRect(framePad, framePad, imgW, imgH);
        ctx.restore();
      }

      if (adjustments.grain > 0) {
        const imageData = ctx.getImageData(framePad, framePad, imgW, imgH);
        const data = imageData.data;
        const intensity = adjustments.grain * 1.1;
        for (let i = 0; i < data.length; i += 4) {
          const noise = (Math.random() - 0.5) * intensity;
          data[i] = Math.max(0, Math.min(255, data[i] + noise));
          data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
          data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
        }
        ctx.putImageData(imageData, framePad, framePad);
      }

      if (adjustments.showFrame) {
        ctx.strokeStyle = 'rgba(24, 24, 27, 0.08)';
        ctx.lineWidth = 2;
        ctx.strokeRect(framePad, framePad, imgW, imgH);

        const captionText = adjustments.caption.trim();
        if (captionText) {
          const fontSize = Math.max(20, Math.round(imgW * 0.028));
          ctx.fillStyle = '#18181B';
          ctx.font = `600 ${fontSize}px "Outfit", sans-serif`;
          ctx.textBaseline = 'middle';
          ctx.fillText(
            captionText,
            framePad,
            framePad + imgH + bottomPad * 0.44
          );
        }

        const metaFontSize = Math.max(13, Math.round(imgW * 0.015));
        ctx.fillStyle = '#71717A';
        ctx.font = `400 ${metaFontSize}px "JetBrains Mono", monospace`;
        ctx.textBaseline = 'middle';
        const stamp = customImageName
          ? `SOLSTICE STUDIO · ${customImageName.toUpperCase()}`
          : `SOLSTICE TURTLE · ${selectedPhoto.lensSpec.toUpperCase()}`;
        ctx.fillText(stamp, framePad, framePad + imgH + bottomPad * 0.72);
      }

      setIsLoaded(true);
    };

    img.onerror = () => {
      if (cancelled) return;
      setLoadError(true);
    };

    return () => {
      cancelled = true;
    };
  }, [activeSource, adjustments, customImageName, selectedPhoto.lensSpec]);

  const applyPreset = (preset: PresetOption) => {
    setActivePreset(preset.id);
    setAdjustments((prev) => ({
      ...prev,
      ...preset.values,
    }));
  };

  const resetAll = () => {
    setActivePreset('original');
    setAdjustments({
      brightness: 100,
      contrast: 100,
      saturation: 100,
      warmth: 0,
      grain: 0,
      grayscale: false,
      flipped: false,
      showFrame: true,
      caption: customImageSrc ? 'Солнечный день' : selectedPhoto.defaultCaption,
    });
  };

  const handleUploadFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomImageSrc(reader.result);
        setCustomImageName(file.name.replace(/\.[^.]+$/, ''));
        setAdjustments((prev) => ({
          ...prev,
          caption: 'Солнечный кадр',
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mime = exportFormat === 'jpeg' ? 'image/jpeg' : 'image/png';
    const dataUrl = canvas.toDataURL(mime, 0.95);
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `solstice-turtle-${activePreset}.${exportFormat}`;
    link.click();
  };

  return (
    <section
      id="studio"
      className="mx-auto max-w-[1200px] border-t border-zinc-200 px-6 py-20 lg:px-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-teal-800">
            Бесплатная клиентская фотостудия · Без регистрации и ключей
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Настройте свет, плёнку и рамку
          </h2>
          <p className="mt-3 text-base text-zinc-600">
            Обрабатывайте черепах прямо в браузере или загрузите свой кадр.
            Все фильтры и экспорт работают мгновенно на вашем устройстве.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUploadFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Загрузить своё фото
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Сбросить
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Live Canvas Preview */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-stone-100 p-4 sm:p-6">
            {loadError ? (
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-stone-200/70 p-8 text-center text-sm text-zinc-600">
                Не удалось загрузить изображение в студию. Попробуйте выбрать
                другой кадр.
              </div>
            ) : (
              <div className="relative flex items-center justify-center">
                <canvas
                  ref={canvasRef}
                  className={`max-h-[560px] w-auto max-w-full rounded-lg shadow-sm transition-opacity duration-200 ${
                    isLoaded ? 'opacity-100' : 'opacity-40'
                  }`}
                />
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-4 text-xs text-zinc-500">
            <div className="flex items-center gap-2">
              <span>Источник:</span>
              <span className="font-medium text-zinc-800">
                {customImageName || selectedPhoto.title}
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono-tabular">
              <span>Яркость {adjustments.brightness}%</span>
              <span aria-hidden="true">·</span>
              <span>Контраст {adjustments.contrast}%</span>
              <span aria-hidden="true">·</span>
              <span>Тепло +{adjustments.warmth}%</span>
            </div>
          </div>
        </div>

        {/* Right: Studio Controls */}
        <div className="space-y-8 rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-5">
          {/* Source Selector */}
          <div>
            <p className="mb-3 text-xs font-semibold tracking-tight text-zinc-900">
              Выбор кадра
            </p>
            <div className="grid grid-cols-3 gap-2">
              {photos.map((photo, idx) => {
                const isActive = !customImageSrc && selectedPhoto.id === photo.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onSelectPhoto(photo)}
                    className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                      isActive
                        ? 'border-teal-800 bg-teal-50/70 text-teal-900'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
                    }`}
                  >
                    Кадр 0{idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Presets */}
          <div className="border-t border-zinc-100 pt-6">
            <p className="mb-3 text-xs font-semibold tracking-tight text-zinc-900">
              Плёночные пресеты
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    activePreset === preset.id
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-4 border-t border-zinc-100 pt-6">
            <div className="flex items-center justify-between">
              <label htmlFor="brightness-range" className="text-xs font-medium text-zinc-700">
                Яркость солнца
              </label>
              <span className="font-mono-tabular text-xs text-zinc-500">
                {adjustments.brightness}%
              </span>
            </div>
            <input
              id="brightness-range"
              type="range"
              min={60}
              max={150}
              value={adjustments.brightness}
              onChange={(e) => {
                setActivePreset('custom');
                setAdjustments((p) => ({ ...p, brightness: Number(e.target.value) }));
              }}
              className="w-full accent-teal-800"
            />

            <div className="flex items-center justify-between pt-1">
              <label htmlFor="contrast-range" className="text-xs font-medium text-zinc-700">
                Контраст
              </label>
              <span className="font-mono-tabular text-xs text-zinc-500">
                {adjustments.contrast}%
              </span>
            </div>
            <input
              id="contrast-range"
              type="range"
              min={70}
              max={160}
              value={adjustments.contrast}
              onChange={(e) => {
                setActivePreset('custom');
                setAdjustments((p) => ({ ...p, contrast: Number(e.target.value) }));
              }}
              className="w-full accent-teal-800"
            />

            <div className="flex items-center justify-between pt-1">
              <label htmlFor="warmth-range" className="text-xs font-medium text-zinc-700">
                Тёплый оттенок загара
              </label>
              <span className="font-mono-tabular text-xs text-zinc-500">
                +{adjustments.warmth}%
              </span>
            </div>
            <input
              id="warmth-range"
              type="range"
              min={0}
              max={60}
              value={adjustments.warmth}
              onChange={(e) => {
                setActivePreset('custom');
                setAdjustments((p) => ({ ...p, warmth: Number(e.target.value) }));
              }}
              className="w-full accent-teal-800"
            />

            <div className="flex items-center justify-between pt-1">
              <label htmlFor="saturation-range" className="text-xs font-medium text-zinc-700">
                Насыщенность
              </label>
              <span className="font-mono-tabular text-xs text-zinc-500">
                {adjustments.saturation}%
              </span>
            </div>
            <input
              id="saturation-range"
              type="range"
              min={0}
              max={170}
              value={adjustments.saturation}
              onChange={(e) => {
                setActivePreset('custom');
                setAdjustments((p) => ({ ...p, saturation: Number(e.target.value) }));
              }}
              className="w-full accent-teal-800"
            />

            <div className="flex items-center justify-between pt-1">
              <label htmlFor="grain-range" className="text-xs font-medium text-zinc-700">
                Плёночное зерно
              </label>
              <span className="font-mono-tabular text-xs text-zinc-500">
                {adjustments.grain}
              </span>
            </div>
            <input
              id="grain-range"
              type="range"
              min={0}
              max={40}
              value={adjustments.grain}
              onChange={(e) => {
                setActivePreset('custom');
                setAdjustments((p) => ({ ...p, grain: Number(e.target.value) }));
              }}
              className="w-full accent-teal-800"
            />
          </div>

          {/* Frame & Caption */}
          <div className="space-y-4 border-t border-zinc-100 pt-6">
            <div className="flex items-center justify-between gap-4">
              <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-zinc-800">
                <input
                  type="checkbox"
                  checked={adjustments.showFrame}
                  onChange={(e) =>
                    setAdjustments((p) => ({ ...p, showFrame: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-zinc-300 accent-teal-800"
                />
                Паспарту и подпись
              </label>

              <button
                type="button"
                onClick={() =>
                  setAdjustments((p) => ({ ...p, flipped: !p.flipped }))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0"
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" aria-hidden="true" />
                Отразить
              </button>
            </div>

            {adjustments.showFrame && (
              <div>
                <label
                  htmlFor="frame-caption"
                  className="mb-1.5 block text-xs font-medium text-zinc-600"
                >
                  Текст подписи на открытке
                </label>
                <input
                  id="frame-caption"
                  type="text"
                  maxLength={56}
                  value={adjustments.caption}
                  onChange={(e) =>
                    setAdjustments((p) => ({ ...p, caption: e.target.value }))
                  }
                  placeholder="Например: Не беспокоить до заката"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-teal-800 focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Export Action */}
          <div className="flex items-center gap-3 border-t border-zinc-100 pt-6">
            <div className="flex rounded-lg bg-zinc-100 p-1 shrink-0">
              <button
                type="button"
                onClick={() => setExportFormat('png')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  exportFormat === 'png'
                    ? 'bg-white text-zinc-900 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                PNG
              </button>
              <button
                type="button"
                onClick={() => setExportFormat('jpeg')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  exportFormat === 'jpeg'
                    ? 'bg-white text-zinc-900 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                JPEG
              </button>
            </div>

            <button
              type="button"
              onClick={handleExport}
              disabled={!isLoaded || loadError}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Скачать открытку
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
