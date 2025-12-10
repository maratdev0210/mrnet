import MobileLogo from "@/public/Vector (1).svg";
import Group9 from "@/public/Group 9.svg";
import Image from "next/image";
import { FOOTER_DATA } from "@/public/data/footer";
import { Fragment } from "react";

export function MobileFooter() {
  return (
    <>
      <p className="text-white uppercase text-14px">Дефолтный подвал</p>
      <div className="flex gap-4 *:text-white *:text-[11px] *:font-light mt-8">
        <p>{FOOTER_DATA.address}</p>
        <p>
          Служба поддержки:
          <br></br>
          {FOOTER_DATA.supportInfo.map((info, index) => {
            return (
              <Fragment key={index}>
                <span className="underline">{info}</span>
                <br></br>
              </Fragment>
            );
          })}
          График работы: 24/7
        </p>
      </div>
      <div className="mt-8">
        <p className="text-white text-[11px] font-light">
          Почта: <span className="underline">info@mrnet.ru</span> <br></br>
          График работы: по будням <br></br>с 9:00 до 19:00 по Москве
        </p>
      </div>
      <div className="mt-8 *:text-white *:text-[11px] *:underline *:font-light flex flex-col gap-4">
        <div>
          {FOOTER_DATA.documents.map((document, index) => {
            return <p key={index}>{document}</p>;
          })}
        </div>
        <div>
          {FOOTER_DATA.guides.map((guide, index) => {
            return <p key={index}>{guide}</p>;
          })}
        </div>
      </div>
      <div className="mt-12 flex justify-between">
        <Image src={MobileLogo} alt="logo" className="w-[163px]" />
        <div className="relative top-2">
          <p className="text-white text-[11px] font-light">
            ©2025 mrnet.ru <br></br>
            Все права защищены
          </p>
        </div>
      </div>
      <p className="text-white mt-4 text-[11px] tracking-widest">
        КАТЕГОРИЧЕСКИ НОВЫЙ <br></br> ИНТЕРНЕТ ДЛЯ БИЗНЕСА
      </p>
      <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mt-12">
        <Image src={Group9} alt="image" className="mx-auto" />
      </div>
    </>
  );
}
