
import { useEffect, useCallback, useState } from "react";
 
/* ------------------------------------------------------------------
   VideoModal — React + Tailwind
   Works with YouTube / Vimeo embed URLs or direct .mp4 files.
   - ESC key close
   - Click outside (backdrop) close
   - Body scroll lock while open
   - Video fully unmounts on close (audio stops)
   - Fade + scale-in animation
------------------------------------------------------------------- */
 
const VideoModal = ({ isOpen, onClose, videoUrl, title = "Walkthrough Video" }) => {
  // Close on ESC
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );
 
  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden"; // scroll lock
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);
 
  if (!isOpen) return null;
 
  const isDirectFile = /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoUrl);
 
  return (
    <div
      className="fixed inset-0 z-10000000 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-[fadeIn_0.25s_ease-out]"
        onClick={onClose}
      />
 
      {/* Modal box */}
      <div className="relative w-full max-w-4xl animate-[scaleIn_0.3s_ease-out]">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-10 right-0 sm:-top-12 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-[#b36fad] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b36fad]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
 
        {/* 16:9 video area */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl ring-1 ring-white/10">
          {isDirectFile ? (
            <video
              src={videoUrl}
              className="h-full w-full"
              controls
              autoPlay
              playsInline
            />
          ) : (
            <iframe
              src={`${videoUrl}${videoUrl.includes("?") ? "&" : "?"}autoplay=1&rel=0`}
              title={title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>
      </div>
 
      {/* Keyframes (Tailwind arbitrary animations need these once globally,
          or drop this style tag here for a self-contained component) */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.92); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};
 
export default VideoModal;