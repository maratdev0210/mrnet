import Image from "next/image";
import { SupportProps } from "@/lib/types/support.type";
import { SUPPORT_DATA } from "@/public/data/support";

function SupportCard({ heading, image, benefits }: SupportProps) {
  return (
    <div className="border border-[#FF4C00] flex flex-col justify-between xl:block p-4 xl:flex-1 xl:pl-5 xl:pr-5 xl:pt-2 xl:pb-4 h-[253px] xl:h-[146px] rounded-lg bg-[linear-gradient(70deg,#000000_45%,#FF4C00_100%)] xl:bg-[linear-gradient(250deg,#000000_62%,#FF4C00_100%)]">
      <div className="xl:flex flex-row justify-between">
        <p className="text-white uppercase text-[19px] xl:text-[26px]">
          {heading}
        </p>
        <Image
          className="w-20 h-[60px] relative top-2"
          src={image}
          alt="image"
        />
      </div>
      <div>
        <ul className="supportList">
          {benefits.map((benefit, index) => {
            return (
              <li className="text-white text-[16px]" key={index}>
                {benefit}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function Support() {
  return (
    <section className="mt-12">
      <p className="text-white text-[32px] uppercase">ТЕХПОДДЕРЖКА 24/7</p>
      <div className="flex flex-col xl:flex-row justify-between mt-4 gap-4">
        {SUPPORT_DATA.map((data, index) => {
          return <SupportCard {...data} key={index} />;
        })}
      </div>
      <p className="text-white uppercase text-lg xl:text-[32px] mt-8">
        Наши специалисты <br className="xl:hidden"></br> на связи круглосуточно.
        <br></br>Отвечают по телефону, <br className="xl:hidden"></br> в почте и
        Telegram
      </p>
    </section>
  );
}
