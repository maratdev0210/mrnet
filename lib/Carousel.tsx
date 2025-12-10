"use client";

import React from "react";
import Image from "next/image";
import Arrow from "@/public/Arrow.svg";

interface CarouselProps {
  selectedImageId: number;
  setSelectedImageId: React.Dispatch<React.SetStateAction<number>>;
}

export function Carousel({
  selectedImageId,
  setSelectedImageId,
}: CarouselProps) {
  return (
    <div className="lg:hidden w-[335px] mt-14 flex justify-between items-center">
      <Image
        onClick={() =>
          setSelectedImageId(selectedImageId === 0 ? 2 : selectedImageId - 1)
        }
        alt="arrow"
        src={Arrow}
        className="size-8"
      />
      <div className="flex gap-4">
        {[1, 2, 3].map((_, index) => {
          return (
            <span
              key={index}
              onClick={() => setSelectedImageId(index)}
              className={`${selectedImageId === index ? "bg-[#00E4F0]" : "bg-black"} border border-[#00E4F0] size-2.5 rounded-full`}
            ></span>
          );
        })}
      </div>
      <Image
        onClick={() => setSelectedImageId((selectedImageId + 1) % 3)}
        alt="arrow"
        src={Arrow}
        className="rotate-180 size-8"
      />
    </div>
  );
}
