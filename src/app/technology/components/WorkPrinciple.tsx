"use client";

import FirstImage from "@/public/Rectangle 328.png"
import SecondImage from "@/public/Rectangle 324.svg"
import ThirdImage from "@/public/Rectangle 325.png"
import Image from "next/image";
import { Carousel } from "lib/Carousel";
import { useState } from "react";

export function Comp1() {
  const [selectedImageId, setSelectedImageId] = useState(0);
  const gallery = [
    {
      image: FirstImage,
      text: "ПО «Бондинг» агрегирует несколько операторов связи в мультироутере",
      id: 0,
    },
    {
      image: SecondImage,
      text: "ПО «Платформа управления сетевыми устройствами» в облаке обеспечивает мониторинг и управление ",
      id: 1,
    },
    {
      image: ThirdImage,
      text: "Агрегирование нескольких каналов и облачная платформа повышают отказоустойчивость интернета ",
      id: 2,
    },
  ];

  return (
    <div className="mt-8">
      <p className="text-2xl lg:text-[32px] text-white">Принцип работы</p>
      <div className="w-[335px] border-[#FF4C00] border h-[343px] flex flex-col justify-between pr-[5%] pl-[5%] pt-[4%] pb-[4%] rounded-lg mt-4 xl:hidden">
        <Image
          unoptimized
          src={gallery[selectedImageId].image}
          className="w-[335px] h-[150px] lg:w-[408px] xl:h-[200px]"
          alt="image"
        />
        <p className="text-white text-[19px] xl:text-xl uppercase w-[290px]">
          {gallery[selectedImageId].text}
        </p>
      </div>
      <div className="hidden xl:flex flex-row justify-between mt-16">
        {gallery.map(({ image, text, id }) => {
          return (
            <div
              className="border-[#FF4C00] h-[390px] border pr-5 pl-5 pt-4 pb-4 rounded-lg flex flex-col justify-between"
              key={id}
            >
              <Image
                unoptimized
                src={image}
                className="w-[408px] h-[200px]"
                alt="image"
              />
              <p className="text-white text-xl uppercase w-[380px]">{text}</p>
            </div>
          );
        })}
      </div>

      <Carousel
        selectedImageId={selectedImageId}
        setSelectedImageId={setSelectedImageId}
      />
    </div>
  );
}
