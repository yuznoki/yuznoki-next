"use client";

import { useState } from "react";

export type PhotoGalleryItem = {
  src: string;
  alt: string;
};

type PhotoGalleryProps = {
  items: PhotoGalleryItem[];
};

export default function PhotoGallery({
  items,
}: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  const selected =
    selectedIndex === null
      ? null
      : items[selectedIndex];

  return (
    <>
      <div className="photo-gallery">
        {items.map((item, index) => (
          <button
            key={`${item.src}-${index}`}
            type="button"
            className="photo-gallery__button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`${item.alt}を拡大表示`}
          >
            <img
              className="photo-gallery__image"
              src={item.src}
              alt={item.alt}
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="photo-gallery__modal"
          role="dialog"
          aria-modal="true"
          aria-label="写真の拡大表示"
        >
          <button
            type="button"
            className="photo-gallery__close"
            onClick={() => setSelectedIndex(null)}
            aria-label="拡大表示を閉じる"
          >
            ×
          </button>

          <img
            className="photo-gallery__modal-image"
            src={selected.src}
            alt={selected.alt}
          />
        </div>
      )}
    </>
  );
}