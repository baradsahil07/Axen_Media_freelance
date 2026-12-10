import { useState } from 'react';

const getVimeoId = (url = '') => url.match(/vimeo\.com\/(?:video\/)?(\d+)/)?.[1];

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="ml-[0.1em] h-[45%] w-[45%]"
    >
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="M21 3l-7 7" />
      <path d="M3 21l7-7" />
    </svg>
  );
}

/**
 * 16:9 card for TV / OTT commercials.
 * Same props as ShortVideoCard: item, isPlaying, onPlay, onStop, onExpand.
 * Height comes from aspect-video, so it can never be taller than it is wide.
 */
export function LandscapeVideoCard({ item, isPlaying, onPlay, onStop, onExpand }) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const vimeoId = getVimeoId(item?.video);
  const thumb = item?.poster || (vimeoId ? `https://vumbnail.com/${vimeoId}.jpg` : null);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[max(0.6rem,1.2cqw)] bg-[#EDEDED]">
      {isPlaying && vimeoId ? (
        <>
          <iframe
            title={item?.title ?? 'Commercial'}
            src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
          <div className="absolute right-2 top-2 flex gap-2">
            <button
              type="button"
              onClick={() => onExpand?.(item)}
              aria-label="Expand video"
              className="h-8 w-8 cursor-pointer rounded-full bg-black/60 p-2 text-white outline-none transition-colors hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-white"
            >
              <ExpandIcon />
            </button>
            <button
              type="button"
              onClick={onStop}
              aria-label="Close video"
              className="h-8 w-8 cursor-pointer rounded-full bg-black/60 text-lg leading-none text-white outline-none transition-colors hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-white"
            >
              ×
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => onPlay?.(item?.id)}
          aria-label={`Play ${item?.title ?? 'video'}`}
          className="group absolute inset-0 block h-full w-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
        >
          {thumb && !thumbFailed && (
            <img
              src={thumb}
              alt=""
              loading="lazy"
              onError={() => setThumbFailed(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          )}
          <span className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/25" />
          <span className="absolute left-1/2 top-1/2 flex h-[clamp(2.75rem,18%,4rem)] aspect-square -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
            <PlayIcon />
          </span>
        </button>
      )}
    </div>
  );
}

export default LandscapeVideoCard;
