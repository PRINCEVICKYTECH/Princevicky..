import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_VIDEO_REELS } from '../data/studioData';

export function HeroVideoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [streamReady, setStreamReady] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const progressRef = useRef(0);

  const activeReel = HERO_VIDEO_REELS[activeIndex];

  useEffect(() => {
    HERO_VIDEO_REELS.forEach((reel) => {
      const img = new Image();
      img.src = reel.image;
      imagesRef.current[reel.id] = img;
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const canvasWithCapture = canvas as HTMLCanvasElement & {
      captureStream?: (frameRate?: number) => MediaStream;
    };

    if (typeof canvasWithCapture.captureStream === 'function') {
      try {
        const stream = canvasWithCapture.captureStream(30);
        video.srcObject = stream;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Canvas remains visible underneath if autoplay stream is restricted
          });
        }
        setStreamReady(true);
      } catch {
        setStreamReady(false);
      }
    }
  }, []);

  useEffect(() => {
    progressRef.current = 0;
    setElapsedSec(0);
  }, [activeIndex]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let rafId = 0;
    let lastTimestamp = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      const duration = activeReel.durationSec;
      if (isPlaying && !prefersReducedMotion) {
        progressRef.current += dt / duration;
        if (progressRef.current >= 1) {
          progressRef.current = 0;
          setActiveIndex((prev) => (prev + 1) % HERO_VIDEO_REELS.length);
          return;
        }
      }

      const currentSec = Math.min(
        duration,
        Math.floor(progressRef.current * duration),
      );
      setElapsedSec((prev) => (prev !== currentSec ? currentSec : prev));

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      const img = imagesRef.current[activeReel.id];

      if (canvas && ctx && img && img.complete && img.naturalWidth > 0) {
        const w = canvas.width;
        const h = canvas.height;
        const t = prefersReducedMotion ? 0.25 : progressRef.current;
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

        const scale =
          activeReel.panFrom.scale +
          (activeReel.panTo.scale - activeReel.panFrom.scale) * ease;
        const panX =
          activeReel.panFrom.x +
          (activeReel.panTo.x - activeReel.panFrom.x) * ease;
        const panY =
          activeReel.panFrom.y +
          (activeReel.panTo.y - activeReel.panFrom.y) * ease;

        ctx.clearRect(0, 0, w, h);

        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = w / h;
        let baseW = w;
        let baseH = h;
        if (imgAspect > canvasAspect) {
          baseH = h;
          baseW = h * imgAspect;
        } else {
          baseW = w;
          baseH = w / imgAspect;
        }

        const drawW = baseW * scale;
        const drawH = baseH * scale;
        const drawX = (w - drawW) / 2 + panX * w;
        const drawY = (h - drawH) / 2 + panY * h;

        ctx.drawImage(img, drawX, drawY, drawW, drawH);

        // Subtle cool blue editorial film grade tint
        const grade = ctx.createLinearGradient(0, 0, w, h);
        grade.addColorStop(0, 'rgba(8, 26, 75, 0.14)');
        grade.addColorStop(1, 'rgba(29, 78, 216, 0.08)');
        ctx.fillStyle = grade;
        ctx.fillRect(0, 0, w, h);
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [activeIndex, activeReel, isPlaying]);

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_VIDEO_REELS.length) % HERO_VIDEO_REELS.length,
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_VIDEO_REELS.length);
  };

  const formatTime = (sec: number) => `00:0${Math.min(sec, 9)}`;

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#C7D8F4] bg-[#071642] shadow-[0_24px_60px_rgba(11,34,107,0.16)] lg:aspect-auto lg:min-h-[430px] lg:flex-1">
        {/* Instant base image ensures zero blank frames on first paint */}
        <img
          src={activeReel.image}
          alt={activeReel.imageAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Animated studio showreel canvas */}
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Real HTML5 video stream fed by the animated canvas */}
        <video
          ref={videoRef}
          muted
          playsInline
          autoPlay
          aria-label={`Web development company showreel: ${activeReel.title}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            streamReady ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />

        {/* Measured contrast scrim for legible white text */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051136]/92 via-[#06184C]/35 to-[#06184C]/20" />

        {/* Top control strip */}
        <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-4">
          <div className="text-xs font-medium tracking-wide text-white/90">
            <span>Studio Reel {activeReel.index}</span>
            <span className="mx-2 text-white/45" aria-hidden="true">
              /
            </span>
            <span className="text-[#93C5FD]">{activeReel.chapter}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-white/85 tabular-nums">
              {formatTime(elapsedSec)} / {formatTime(activeReel.durationSec)}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-[#061542]/70 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-[#1446A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px]" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom reel caption & slide controls */}
        <div className="absolute right-5 bottom-5 left-5 z-10 flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div className="max-w-lg">
              <p className="text-xs font-semibold tracking-wider text-[#93C5FD] uppercase">
                {activeReel.deliverableNote}
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {activeReel.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                {activeReel.caption}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous showreel video"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-[#061542]/75 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-[#1446A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next showreel video"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-[#061542]/75 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-[#1446A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 3-segment reel progress track */}
          <div className="grid grid-cols-3 gap-2">
            {HERO_VIDEO_REELS.map((reel, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              const pct = isActive
                ? Math.min(100, (elapsedSec / reel.durationSec) * 100)
                : isPast
                  ? 100
                  : 0;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Jump to reel ${reel.index}: ${reel.chapter}`}
                  className="group py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="block h-1 w-full overflow-hidden rounded-full bg-white/25">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-[#93C5FD] to-white transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Reel Selector Strip */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {HERO_VIDEO_REELS.map((reel, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                active
                  ? 'border-[#1D4ED8] bg-gradient-to-r from-[#0A2066] to-[#174AB2] text-white shadow-[0_8px_20px_rgba(29,78,216,0.18)]'
                  : 'border-[#DCE6F7] bg-white text-[#1E335E] hover:border-[#93C5FD] hover:bg-[#F5F9FF]'
              }`}
            >
              <div className="min-w-0">
                <span
                  className={`block font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#BFDBFE]' : 'text-[#5A7099]'
                  }`}
                >
                  Reel {reel.index}
                </span>
                <span className="block truncate text-sm font-semibold">
                  {reel.chapter}
                </span>
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                  active ? 'text-white' : 'text-[#1D4ED8]'
                }`}
              >
                {active ? (isPlaying ? 'Playing' : 'Paused') : 'Watch'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
