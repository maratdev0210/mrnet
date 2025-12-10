"use client";

import Image from "next/image";
import { Carousel } from "lib/Carousel";
import { useState } from "react";
import { useLargeScreen } from "lib/hooks/useLargeScreen";
import { SolutionProps } from "@/lib/types/solutions.type";
import { SOLUTION_DATA } from "@/public/data/solutions";

function Card({
  image,
  imageSteps,
  additionalImageSteps,
  heading,
  additionalHeading,
  paragraph,
  highlightedParagraph,
  disclaimer,
  className,
}: SolutionProps) {
  return (
    <div
      className={`${className} w-[335px] flex flex-col justify-between p-4 xl:p-5 rounded-lg h-[567px] border border-[#00E4F0] bg-[linear-gradient(70deg,#000000_45%,#00E4F0_100%)] xl:bg-[linear-gradient(250deg,#000000_62%,#00E4F0_100%)]`}
    >
      <div className="flex gap-2">
        {additionalImageSteps !== null && (
          <Image src={additionalImageSteps} alt="step" />
        )}
        <Image src={imageSteps} alt="step" />
      </div>
      <div>
        <p className="text-white text-[19px] uppercase xl:text-[26px]">
          {heading}
        </p>
      </div>
      {image !== null && (
        <Image
          src={image}
          alt="image"
          className="w-[305px] h-[284px] xl:w-[290px] xl:h-[220px] rounded-lg"
        />
      )}
      {additionalHeading !== null && (
        <div>
          <p className="text-[#00E4F0] text-sm xl:text-[20px] w-[300px] xl:w-[417px] uppercase">
            {additionalHeading}
          </p>
        </div>
      )}
      <div className="flex flex-col justify-between gap-4">
        <p className="text-white text-lg w-full ">{paragraph}</p>
        {highlightedParagraph && (
          <p className="text-white text-lg  underline w-full">
            Функциональные возможности {heading}
          </p>
        )}
        {disclaimer && (
          <p className="text-white text-lg w-full">
            Цены на {heading} рассчитываются индивидуально под клиента. Для
            запроса цены <span className="underline">оставьте заявку</span>
          </p>
        )}
      </div>
    </div>
  );
}

export function Solutions() {
  const [selectedImageId, setSelectedImageId] = useState<number>(0);
  const isLargeScreen = useLargeScreen();
  return (
    <section className="mt-12">
      <h2 className="uppercase text-[32px] text-white">Состав решения</h2>
      <div className="xl:flex xl:flex-row mt-4 gap-4">
        {SOLUTION_DATA.map(
          (props) =>
            (props.id === selectedImageId || isLargeScreen) && (
              <Card {...props} key={props.id} />
            )
        )}
      </div>
      <Carousel
        selectedImageId={selectedImageId}
        setSelectedImageId={setSelectedImageId}
      />
    </section>
  );
}
