import { useState } from 'react';
import { ArrowUpRight, Download, Maximize2, SlidersHorizontal } from 'lucide-react';
import { TURTLE_GALLERY, type TurtlePhoto } from './data/turtleGallery';
import { LightboxModal } from './components/LightboxModal';
import { PhotoStudio } from './components/PhotoStudio';
import { ResilientImage } from './components/ResilientImage';

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState<TurtlePhoto>(TURTLE_GALLERY[0]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleDownloadOriginal = (photo: TurtlePhoto) => {
    const link = document.createElement('a');
    link.href = photo.src;
    link.download = `solstice-turtle-${photo.id}.jpg`;
    link.click();
  };

  const scrollToStudioWith = (photo: TurtlePhoto) => {
    setSelectedPhoto(photo);
    const el = document.getElementById('studio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-zinc-200/90 bg-[#FAF9F6]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4 lg:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            Solstice Turtle
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex">
            <a
              href="#gallery"
              className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Галерея
            </a>
            <a
              href="#studio"
              className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Фотостудия
            </a>
            <a
              href="#stories"
              className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Истории кадров
            </a>
            <a
              href="#download"
              className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Экспорт
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleDownloadOriginal(selectedPhoto)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Скачать оригинал
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Split-Screen Hero */}
        <section className="mx-auto max-w-[1200px] px-6 pb-14 pt-12 lg:px-8 lg:pt-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                  <span>Летняя серия 01</span>
                  <span aria-hidden="true">·</span>
                  <span>Пляжная съёмка</span>
                  <span aria-hidden="true">·</span>
                  <span>35 мм оптика</span>
                </p>

                <h1 className="mt-5 max-w-xl text-balance font-display text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
                  Черепаха, которая знает толк в загаре
                </h1>

                <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-600">
                  Три бесплатных солнечных кадра высокого разрешения: морская
                  черепаха в винтажных очках на полотенце, курортный шезлонг и
                  полуденный отдых на тёплом камне у воды. Скачивайте сразу или
                  оформите открытку в студии ниже.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToStudioWith(TURTLE_GALLERY[0])}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  Открыть в фотостудии
                </button>

                <a
                  href="#gallery"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0"
                >
                  Смотреть все кадры
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-zinc-200 bg-stone-100">
                <ResilientImage
                  src={TURTLE_GALLERY[0].src}
                  alt={TURTLE_GALLERY[0].alt}
                  title={TURTLE_GALLERY[0].title}
                  onClick={() => setLightboxIndex(0)}
                  className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-[1.015] lg:h-full"
                />

                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label="Увеличить главный кадр"
                  className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-zinc-950/75 px-3 py-2 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-zinc-950 whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Крупно
                </button>
              </div>
            </div>
          </div>

          {/* Full-Width Spec Strip Below Hero Split */}
          <div className="mt-14 grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-5 sm:pr-6">
              <p className="font-mono-tabular text-2xl font-semibold text-zinc-900">
                03 кадра
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                Пляж, шезлонг и прибрежный камень в высоком разрешении
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono-tabular text-2xl font-semibold text-zinc-900">
                0 ₽
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                Свободное скачивание и локальная цветокоррекция в браузере
              </p>
            </div>
            <div className="py-5 sm:pl-6">
              <p className="font-mono-tabular text-2xl font-semibold text-zinc-900">
                PNG / JPEG
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                Экспорт с авторской подписью, рамкой и плёночными пресетами
              </p>
            </div>
          </div>
        </section>

        {/* Curated Gallery Section */}
        <section
          id="gallery"
          className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-teal-800">
                Коллекция серии
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900">
                Три солнечных настроения
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600">
              Нажмите на любой кадр, чтобы рассмотреть детали на весь экран или
              отправить его в фотостудию для обработки.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TURTLE_GALLERY.map((photo, index) => {
              const isSelected = selectedPhoto.id === photo.id;
              return (
                <article
                  key={photo.id}
                  className="flex flex-col"
                >
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-200 bg-stone-100">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      title={photo.title}
                      onClick={() => setLightboxIndex(index)}
                      className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                        <span className="font-mono-tabular">
                          0{index + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{photo.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">
                          {photo.aspectLabel}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-zinc-900">
                        {photo.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-600">
                        {photo.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-3 border-t border-zinc-200/80 pt-4">
                      <button
                        type="button"
                        onClick={() => scrollToStudioWith(photo)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                          isSelected
                            ? 'bg-zinc-900 text-white'
                            : 'border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50'
                        }`}
                      >
                        {isSelected ? 'Выбран в студии' : 'В фотостудию'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadOriginal(photo)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-50 whitespace-nowrap shrink-0"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Скачать JPG
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Free Client-Side Photo Studio */}
        <PhotoStudio
          photos={TURTLE_GALLERY}
          selectedPhoto={selectedPhoto}
          onSelectPhoto={setSelectedPhoto}
        />

        {/* Editorial Story Notes */}
        <section
          id="stories"
          className="mx-auto max-w-[1200px] border-t border-zinc-200 px-6 py-20 lg:px-8"
        >
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium text-teal-800">
              Заметки о кадрах
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900">
              Почему черепахи так любят солнце
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            {TURTLE_GALLERY.map((photo, idx) => (
              <div
                key={photo.id}
                className="py-6 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <p className="font-mono-tabular text-xs text-zinc-500">
                  0{idx + 1}. {photo.lensSpec}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-900">
                  {photo.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {photo.story}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Download Band */}
        <section
          id="download"
          className="mx-auto max-w-[1200px] px-6 pb-20 lg:px-8"
        >
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-zinc-200 bg-white p-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900">
                Заберите открытку с загорающей черепахой
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Скачайте оригинальные снимки без водяных знаков или оформите
                открытку в студии выше.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {TURTLE_GALLERY.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => handleDownloadOriginal(photo)}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5 text-teal-800" aria-hidden="true" />
                  Кадр 0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center lg:px-8">
          <p>Solstice Turtle — Бесплатная коллекция и фотостудия</p>
          <div className="flex items-center gap-6">
            <a href="#gallery" className="hover:text-zinc-900">
              Галерея
            </a>
            <a href="#studio" className="hover:text-zinc-900">
              Фотостудия
            </a>
            <a href="#stories" className="hover:text-zinc-900">
              Истории
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        photos={TURTLE_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
        onEditInStudio={scrollToStudioWith}
        onDownloadOriginal={handleDownloadOriginal}
      />
    </div>
  );
}
