"use client";

import Image from "next/image";
import { useState } from "react";
import { storePhotos } from "../data/salon";

export default function SalonCarousel() {
  const [active, setActive] = useState(0);
  const count = storePhotos.length;
  const photo = storePhotos[active];

  function move(offset: number) {
    setActive((index) => (index + offset + count) % count);
  }

  return (
    <section className="carousel" aria-label="Salon photos">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={1448}
        height={1086}
        sizes="(max-width: 760px) 100vw, 58vw"
        priority={active === 0}
      />
      <div className="carousel-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous photo">←</button>
        <output aria-live="polite" aria-label="Current photo">{active + 1} / {count}</output>
        <button type="button" onClick={() => move(1)} aria-label="Next photo">→</button>
      </div>
    </section>
  );
}
