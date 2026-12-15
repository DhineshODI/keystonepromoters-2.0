import { useEffect, useCallback } from "react";
import "./Lightbox.css";

export default function Lightbox({
  isOpen,
  images = [],
  currentIndex,
  setCurrentIndex,
  onClose,
}) {
  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length, setCurrentIndex]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length, setCurrentIndex]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      switch (e.key) {
        case "Escape":
             console.log("Escape pressed");
          onClose();
          break;

        case "ArrowRight":
          e.preventDefault();
          nextImage();
          break;

        case "ArrowLeft":
          e.preventDefault();
          prevImage();
          break;

        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, nextImage, prevImage, onClose]);

  if (!isOpen || images.length === 0) return null;

  return (
    <div className=" lightbox-overlay-op " onClick={onClose} >
      <div
        className="lightbox-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <button
          className="nav-btn prev"
          onClick={prevImage}
          aria-label="Previous"
        >
          ❮
        </button>

        <img
          src={images[currentIndex]}
          alt={`Gallery ${currentIndex + 1}`}
          className="lightbox-image"
        />

        <button
          className="nav-btn next"
          onClick={nextImage}
          aria-label="Next"
        >
          ❯
        </button>

        <div className="counter">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}