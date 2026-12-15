import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Play, Volume2, VolumeX } from 'lucide-react';
import { GALLERY_VIDEOS, GalleryVideoItem, STORE_CONFIG } from '../data/catalog';

interface VideoTileProps {
  video: GalleryVideoItem;
  isUnmuted: boolean;
  onToggleSound: (id: string) => void;
}

const VideoTile: React.FC<VideoTileProps> = ({ video, isUnmuted, onToggleSound }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Lazy-load video source only when near viewport so initial page load is fast
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            if (videoRef.current) {
              videoRef.current.play().catch(() => {
                // Autoplay may be deferred until user tap on some browsers
              });
            }
          } else if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
        });
      },
      { rootMargin: '180px 0px', threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Ensure newly loaded video starts playing automatically when visible or tapped
  useEffect(() => {
    if (!shouldLoad || !videoRef.current) return;
    videoRef.current.play().catch(() => {});
  }, [shouldLoad]);

  // Sync muted state when another tile is unmuted
  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isUnmuted;
    if (isUnmuted) {
      setShouldLoad(true);
      videoRef.current.play().catch(() => {});
    }
  }, [isUnmuted]);

  const handleTap = () => {
    setShouldLoad(true);
    if (videoRef.current && videoRef.current.paused && shouldLoad) {
      videoRef.current.play().catch(() => {});
    }
    onToggleSound(video.id);
  };

  return (
    <div
      ref={containerRef}
      className="group relative rounded-3xl overflow-hidden bg-white border border-[#E5A0C4]/80 shadow-[0_8px_24px_-8px_rgba(157,23,77,0.12)]"
    >
      <div className="relative aspect-[9/14] w-full bg-[#F3C4DC]">
        <video
          ref={videoRef}
          src={shouldLoad ? video.src : undefined}
          muted={!isUnmuted}
          loop
          playsInline
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-label={`${video.title} (${video.styleTag})`}
          className="w-full h-full object-cover"
        />

        {/* Clickable Overlay for Tap-to-Play with Sound */}
        <button
          type="button"
          onClick={handleTap}
          aria-label={
            isUnmuted
              ? `Mute sound for ${video.title}`
              : `Tap to play ${video.title} with sound`
          }
          className="absolute inset-0 w-full h-full flex flex-col justify-between p-2.5 sm:p-3.5 text-left bg-gradient-to-t from-[#2B1B24]/80 via-transparent to-[#2B1B24]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#BE185D] cursor-pointer"
        >
          <div className="flex items-start justify-between gap-1.5">
            <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/90 text-[#9D174D] text-[10px] sm:text-xs font-medium shadow-sm leading-tight">
              {video.styleTag}
            </span>
            <span
              className={`inline-flex items-center gap-1 min-h-[28px] sm:min-h-[34px] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium transition-colors shadow-sm shrink-0 ${
                isUnmuted
                  ? 'bg-[#9D174D] text-white'
                  : 'bg-white/95 text-[#2B1B24] group-hover:bg-[#9D174D] group-hover:text-white'
              }`}
            >
              {isUnmuted ? (
                <>
                  <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                  <span>Sound on</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                  <span>Tap</span>
                  <span className="hidden sm:inline">for sound</span>
                </>
              )}
            </span>
          </div>

          {!isPlaying && (
            <div className="self-center my-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#9D174D]/90 text-white flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5" aria-hidden="true" />
            </div>
          )}

          <div>
            <p className="text-xs sm:text-sm font-medium text-white leading-snug drop-shadow">
              {video.title}
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};

export const VideoGallery: React.FC = () => {
  const [activeSoundId, setActiveSoundId] = useState<string | null>(null);

  const handleToggleSound = (id: string) => {
    setActiveSoundId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-[#F3C4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9D174D] mb-2">
              Real Hair Videos · {STORE_CONFIG.tiktokHandle}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B24] tracking-tight">
              See Our Hair in Motion
            </h2>
            <p className="mt-3 text-base text-[#2B1B24]/80 leading-relaxed">
              Real texture, natural bounce, and silky shine straight from our styling table. Tap any clip to hear and see every detail.
            </p>
          </div>
          <a
            href={STORE_CONFIG.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-[#9D174D] border border-[#E5A0C4] hover:border-[#9D174D] text-[#9D174D] hover:text-white text-sm font-medium inline-flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            <span>Follow {STORE_CONFIG.tiktokHandle} on TikTok</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {GALLERY_VIDEOS.map((video) => (
            <VideoTile
              key={video.id}
              video={video}
              isUnmuted={activeSoundId === video.id}
              onToggleSound={handleToggleSound}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
