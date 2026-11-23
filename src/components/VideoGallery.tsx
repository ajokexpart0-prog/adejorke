import React, { useEffect, useRef, useState } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { GALLERY_VIDEOS, GalleryVideoItem } from '../data/catalog';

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

  // Sync muted state when another tile is unmuted
  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isUnmuted;
    if (isUnmuted) {
      videoRef.current.play().catch(() => {});
    }
  }, [isUnmuted]);

  const handleTap = () => {
    setShouldLoad(true);
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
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
          className="absolute inset-0 w-full h-full flex flex-col justify-between p-3.5 text-left bg-gradient-to-t from-[#2B1B24]/80 via-transparent to-[#2B1B24]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#BE185D] cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/90 text-[#9D174D] text-xs font-medium shadow-sm">
              {video.styleTag}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-full text-xs font-medium transition-colors shadow-sm ${
                isUnmuted
                  ? 'bg-[#9D174D] text-white'
                  : 'bg-white/95 text-[#2B1B24] group-hover:bg-[#9D174D] group-hover:text-white'
              }`}
            >
              {isUnmuted ? (
                <>
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sound on</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tap for sound</span>
                </>
              )}
            </span>
          </div>

          {!isPlaying && (
            <div className="self-center my-auto w-14 h-14 rounded-full bg-[#9D174D]/90 text-white flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-white leading-snug drop-shadow">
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#9D174D] mb-2">
            Real Hair Videos
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B24] tracking-tight">
            See Our Hair in Motion
          </h2>
          <p className="mt-3 text-base text-[#2B1B24]/80 leading-relaxed">
            Real texture, natural bounce, and silky shine straight from our styling table. Tap any clip to hear and see every detail.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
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
