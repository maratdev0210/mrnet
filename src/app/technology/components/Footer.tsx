import Image from "next/image";
import { FOOTER_DATA } from "@/public/data/footer";
import Group10 from "@/public/Group 10.svg";
import Logo from "@/public/Vector.svg";

export function Footer() {
  return (
    <>
      <p className="text-white uppercase text-xl tracking-wider pb-10">
        Дефолтный подвал
      </p>
      <div className="flex justify-between pb-8 *:h-[250px]">
        <div className="flex-1 relative">
          <p className="text-xs font-light text-white">
            ООО «Ньюком Дистрибьюшн», <br></br> ОГРН: 1207700420784, <br></br>
            Юридический адрес: 119017, Российская<br></br> Федерация, г. Москва,{" "}
            <br></br> ул. Большая Ордынка, д. 54 стр. 2
          </p>
          <div className="absolute bottom-0">
            <Image src={Logo} alt="logo" className="mt-12" />
            <p className="text-white text-xs tracking-widest mt-4">
              КАТЕГОРИЧЕСКИ НОВЫЙ<br></br>ИНТЕРНЕТ ДЛЯ БИЗНЕСА
            </p>
          </div>
        </div>
        <div className="flex-1 *:text-white *:text-xs *:font-light relative">
          <p className="leading-5">
            Почта: <span className="underline">info@mrnet.ru</span> <br></br>
            График работы: по будням <br></br>с 9:00 до 19:00 по Москве
          </p>
          <p className="mt-8 leading-5">
            Служба поддержки:
            <br></br>
            {FOOTER_DATA.supportInfo.map((info) => {
              return (
                <>
                  <span className="underline">{info}</span>
                  <br></br>
                </>
              );
            })}
            График работы: 24/7
          </p>
          <p className="mt-4 absolute bottom-0">
            ©2025 mrnet.ru Все права защищены
          </p>
        </div>
        <div className="flex-1 relative *:text-white *:text-xs *:underline">
          <div>
            {FOOTER_DATA.documents.map((document, index) => {
              return (
                <p className="leading-5" key={index}>
                  {document}
                </p>
              );
            })}
          </div>
          <div className="absolute bottom-0">
            {FOOTER_DATA.guides.map((guide, index) => {
              return (
                <p className="leading-5" key={index}>
                  {guide}
                </p>
              );
            })}
          </div>
        </div>
        <div className="mt-auto ml-auto -mr-9.5 -mb-8">
          <Image
            src={Group10}
            alt="image"
            className="pointer-events-none select-none"
          />
        </div>
      </div>
    </>
  );
}
