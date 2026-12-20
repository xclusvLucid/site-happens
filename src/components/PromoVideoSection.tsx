import { useEffect, useRef, useState } from 'react';
import {
  Captions,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PROMO_VIDEO_CAPTIONS, STUDIO_CONFIG } from '../data/studioData';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function PromoVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showCaptions, setShowCaptions] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
      }
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const handleSeek = (value: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = value;
    setCurrentTime(value);
  };

  const activeCaption = PROMO_VIDEO_CAPTIONS.find(
    (cue) => currentTime >= cue.start && currentTime < cue.end
  );

  return (
    <section
      id="showreel"
      className="scroll-mt-16 bg-[#111111] border-b border-[#292929] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.14em] uppercase text-[#A0A0A0]">
              Studio Showcase
            </p>
            <h2
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-white leading-[1.08]"
              style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.75rem)', textWrap: 'balance' }}
            >
              Your business deserves more than just a social media page.
            </h2>
          </div>

          <p className="max-w-[38ch] text-[15px] leading-[1.6] text-[#A0A0A0]">
            A short introduction to how Site Happens turns ideas into clear, modern websites built
            to represent your brand online.
          </p>
        </div>

        {/* Video Frame */}
        <div className="border border-[#292929] bg-[#080808] overflow-hidden">
          <div className="relative aspect-video w-full bg-[#080808]">
            {!hasError ? (
              <video
                ref={videoRef}
                src={STUDIO_CONFIG.promoVideoPath}
                className="h-full w-full object-contain bg-[#080808]"
                autoPlay
                muted
                playsInline
                preload="metadata"
                aria-label="Site Happens promotional video"
                onClick={togglePlay}
                onLoadedMetadata={(e) => {
                  const vid = e.currentTarget;
                  if (Number.isFinite(vid.duration)) {
                    setDuration(vid.duration);
                  }
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onError={() => setHasError(true)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  Promotional film unavailable
                </p>
                <p className="mt-2 max-w-md text-sm text-[#A0A0A0]">
                  Ensure the video file is placed at{' '}
                  <span className="text-white">{STUDIO_CONFIG.promoVideoPath}</span> to play it
                  here.
                </p>
              </div>
            )}

            {/* Subtle Click-to-Play Overlay when paused */}
            {!hasError && !isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play promotional video"
                className="absolute inset-0 flex items-center justify-center bg-black/45 transition-opacity hover:bg-black/35 cursor-pointer"
              >
                <span className="inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center border border-white/80 bg-[#080808]/85 text-white transition-transform hover:scale-105">
                  <Play className="h-7 w-7 fill-white ml-0.5" aria-hidden="true" />
                </span>
              </button>
            )}

            {/* Live Caption Overlay */}
            {!hasError && showCaptions && activeCaption && (
              <div
                aria-live="polite"
                className="pointer-events-none absolute inset-x-4 bottom-4 sm:bottom-6 flex justify-center"
              >
                <p className="max-w-2xl bg-[#080808]/88 border border-[#292929] px-4 py-2 text-center text-[13px] sm:text-[15px] leading-snug text-white backdrop-blur-sm">
                  {activeCaption.text}
                </p>
              </div>
            )}
          </div>

          {/* Custom Monochromatic Controls Bar */}
          <div className="border-t border-[#292929] bg-[#171717] px-4 sm:px-6 py-3.5 flex flex-col gap-3">
            {/* Scrubber Row */}
            <div className="flex items-center gap-3">
              <span className="text-[12px] text-[#A0A0A0] tabular-nums w-9 shrink-0">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 32}
                step={0.1}
                value={Math.min(currentTime, duration || 32)}
                onChange={(e) => handleSeek(parseFloat(e.target.value))}
                aria-label="Seek video timeline"
                className="studio-scrubber w-full"
              />
              <span className="text-[12px] text-[#A0A0A0] tabular-nums w-9 text-right shrink-0">
                {formatTime(duration)}
              </span>
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={hasError}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="inline-flex h-10 items-center gap-2 border border-[#292929] bg-[#111111] px-3.5 text-[13px] font-medium text-white transition-colors hover:border-white disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  disabled={hasError}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="inline-flex h-10 items-center gap-2 border border-[#292929] bg-[#111111] px-3.5 text-[13px] font-medium text-white transition-colors hover:border-white disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mute</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  disabled={hasError}
                  aria-label="Replay video from beginning"
                  className="inline-flex h-10 items-center gap-2 border border-[#292929] bg-[#111111] px-3.5 text-[13px] font-medium text-white transition-colors hover:border-white disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowCaptions((prev) => !prev)}
                disabled={hasError}
                aria-pressed={showCaptions}
                className={`inline-flex h-10 items-center gap-2 border px-3.5 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  showCaptions
                    ? 'border-white bg-white text-[#080808]'
                    : 'border-[#292929] bg-[#111111] text-[#A0A0A0] hover:border-white hover:text-white'
                }`}
              >
                <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showCaptions ? 'Captions On' : 'Captions Off'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
