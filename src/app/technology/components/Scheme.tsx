import Image from "next/image";
import scheme from "@/public/scheme.svg";
import Word2 from "@/public/Group (1).svg";
import Word1 from "@/public/Group.svg";
import Word3 from "@/public/Group (2).svg";
import Vector2 from "@/public/Vector (2).svg";
import Vector3 from "@/public/Vector (3).svg";
import Vector4 from "@/public/Vector (4).svg";
import Vector5 from "@/public/Vector (5).svg";
import Vector6 from "@/public/Vector (6).svg";
import Vector7 from "@/public/Vector (7).svg";
import Vector8 from "@/public/Vector (8).svg";
import Vector9 from "@/public/Vector (9).svg";
import Vector10 from "@/public/Vector (10).svg";
import Vector12 from "@/public/Vector (12).svg";
import Vector13 from "@/public/Vector (13).svg";
import Vector14 from "@/public/Vector (14).svg";
import Vector15 from "@/public/Vector (15).svg";
import Vector16 from "@/public/Vector (16).svg";
import Vector17 from "@/public/Vector (17).svg";
import Vector18 from "@/public/Vector (18).svg";
import Group3 from "@/public/Group (3).svg";
import Group4 from "@/public/Group (4).svg";
import Group5 from "@/public/Group (5).svg";
import Group6 from "@/public/Group (6).svg";
import Group7 from "@/public/Group (7).svg";
import Group8 from "@/public/Group (8).svg";
import Group9 from "@/public/Group (9).svg";
import Group10 from "@/public/Group (10).svg";
import Group11 from "@/public/Group (11).svg";
import Group12 from "@/public/Group (12).svg";
import Group13 from "@/public/Group (13).svg";
import Group14 from "@/public/Group (14).svg";
import Group15 from "@/public/Group (15).svg";
import Group16 from "@/public/Group (16).svg";
import Group17 from "@/public/Group (17).svg";
import Group83 from "@/public/Group 83.svg";
import Group87 from "@/public/Group 87.svg";

export function Scheme() {
  return (
    <section>
      <p className="text-white text-2xl lg:text-[32px] uppercase h-[90px] mt-8">
        Схема работы <br className="lg:hidden"></br> решения{" "}
        <span className="text-4xl lg:text-[46px] lowercase"> mrnet</span>{" "}
      </p>
      <div className="relative pl-[8%] pr-[8%] pt-[7%] pb-[7%] lg:pl-9 lg:pr-9 lg:h-[509px]  rounded-lg border border-[#00E4F0] overflow-visible">
        <div className="lg:hidden">
          <Image src={scheme} alt="scheme" className="rounded-lg" />
        </div>
        <div className="lg:block hidden">
          <div className="flex flex-row">
            <div className="flex flex-col justify-between w-[410px] h-[340px]">
              <div className="flex flex-col items-center justify-between">
                <div className="flex gap-1">
                  <Image src={Word1} alt="word" />
                  <Image src={Word2} alt="word" />
                  <Image src={Word3} alt="word" />
                </div>
                <div className="flex flex-col items-center justify-center mt-4">
                  <Image src={Vector2} alt="vector" />
                  <Image src={Vector3} alt="vector" />
                </div>
              </div>
              <div className="flex justify-between">
                <div className="flex flex-col items-center justify-center w-[120px]">
                  <Image src={Group3} alt="Group 3" />
                  <p className="text-[15px] text-center text-white">
                    клиентские устройства
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center relative bottom-8">
                  <p className="text-[15px] text-center text-white mb-2">
                    LAN или WI-FI
                  </p>
                  <Image src={Vector4} alt="vector" />
                </div>
                <div className="flex flex-col items-center justify-center relative">
                  <Image src={Group4} alt="group" />
                  <p className="text-white text-[15px] text-center mt-4">
                    mrnet<br></br> мультироутер
                  </p>
                </div>
              </div>
            </div>
            <div className="relative left-12 flex flex-col gap-6 top-22">
              <Image src={Vector5} alt="vector" />
              <Image src={Vector6} alt="vector" />
              <Image src={Vector7} alt="vector" />
              <Image src={Vector8} alt="vector" />
            </div>
            <div className="flex items-center justify-between relative left-16 bottom-2">
              <div className="flex gap-2 flex-col items-center justify-between">
                <div className="flex gap-1">
                  <Image src={Group5} alt="group" />
                  <Image src={Vector9} alt="group" />
                  <Image src={Group6} alt="group" />
                </div>
                <div className="flex gap-1">
                  <Image src={Vector10} alt="group" />
                  <Image src={Group7} alt="group" />
                  <Image src={Vector9} alt="vector" />
                  <Image src={Group8} alt="group" />
                </div>
                <div className="flex flex-col items-center justify-center mt-1">
                  <Image src={Vector2} alt="vector" />
                  <Image src={Vector12} alt="vector" />
                </div>
                <div className="mt-4">
                  <Image src={Group9} alt="group" />
                </div>
              </div>
              <div className="flex flex-col gap-12 mt-16">
                <div className="flex flex-col items-center justify-center">
                  <Image src={Group83} alt="group" />
                  <p className="text-[#00E4F0] text-[15px] text-center">
                    20 Мбит/с
                  </p>
                  <Image src={Vector13} alt="vector" />
                </div>
                <div className="flex flex-col items-center justify-center">
                  <Image src={Group83} alt="group" />
                  <p className="text-[#00E4F0] text-[15px] text-center">
                    15 Мбит/с
                  </p>
                  <Image src={Vector13} alt="vector" />
                </div>
                <div className="flex flex-col items-center justify-center">
                  <Image src={Group83} alt="group" />
                  <p className="text-[#00E4F0] text-[15px] text-center">
                    5 Мбит/с
                  </p>
                  <Image src={Vector13} alt="vector" />
                </div>
                <div className="flex flex-col items-center justify-center">
                  <Image src={Group87} alt="group" />
                  <p className="text-[#00E4F0] text-[15px] text-center">
                    50 Мбит/с
                  </p>
                  <Image src={Vector13} alt="vector" />
                </div>
              </div>
              <div className="flex gap-2 flex-col items-center justify-between right-10 relative">
                <div className="flex gap-1 relative top-1">
                  <Image src={Group10} alt="group" />
                  <Image src={Group11} alt="group" />
                </div>
                <div className="flex flex-col items-center justify-center relative top-3">
                  <Image src={Vector2} alt="vector" />
                  <Image src={Vector12} alt="vector" />
                </div>
                <div className="mt-4">
                  <Image src={Group12} alt="group" />
                </div>
              </div>
              <div className="relative right-16 top-8 flex flex-col gap-4">
                <Image src={Vector14} alt="vector" />
                <Image src={Vector15} alt="vector" />
                <Image src={Vector16} alt="vector" />
                <Image src={Vector17} alt="vector" />
              </div>
            </div>
            <div className="flex flex-col justify-between w-[410px] h-[340px]">
              <div className="flex flex-col items-center justify-between relative bottom-2">
                <div className="flex gap-1">
                  <Image src={Group13} alt="word" />
                  <Image src={Group14} alt="word" />
                </div>
                <div className="flex gap-1 mt-1">
                  <Image src={Group15} alt="word" />
                  <Image src={Group16} alt="word" />
                </div>
                <div className="flex flex-col items-center justify-center mt-4">
                  <Image src={Vector2} alt="vector" />
                  <Image src={Vector3} alt="vector" />
                </div>
                <div>
                  <p className="text-[#00E4F0] text-[15px] text-center">
                    20 + 15 + 5 + 50 = 90 Мбит/с
                  </p>
                </div>
              </div>
              <div className="flex justify-between">
                <div className="flex flex-col items-center justify-center w-[120px]">
                  <Image src={Group17} alt="Group 3" />
                  <p className="text-[15px] text-center text-white mt-2">
                    mrnet суммирующий сервер
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center relative bottom-8">
                  <p className="text-[15px] text-center text-white mb-2">
                    статичный IP
                  </p>
                  <Image src={Vector4} alt="vector" />
                </div>
                <div className="flex flex-col items-center justify-center relative">
                  <Image src={Vector18} alt="group" />
                  <p className="text-white text-[15px] text-center mt-4">
                    интернет
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
