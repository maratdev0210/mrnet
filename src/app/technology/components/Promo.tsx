import Image from "next/image";
import Rect147Mobile from "../../../../public/Rectangle 147 Mobile.jpg";

export function Promo() {
  return (
    <section className="xl:flex gap-2 justify between mt-8">
      <div>
        <Image
          className="rounded-lg h-[270px] w-[335px] lg:w-[563px] lg:h-[452px]"
          src={Rect147Mobile}
          alt="Rectangle 147 Mobile"
        />
      </div>
      <div className="xl:hidden mt-4 md:mt-0 pl-[4%] pr-[4%] flex flex-col justify-between h-[587px]  border border-[#00E4F0] rounded-lg bg-[linear-gradient(70deg,#000000_45%,#00E4F0_100%)]">
        <p className="text-[18px] w-[305px] h-[260px] text-white tracking-[100%] leading-[25px] pt-2">
          РЕШЕНИЕ <span className="tracking-normal text-[27px]">mrnet</span>{" "}
          С ТЕХНОЛОГИЕЙ BONDING ОБЪЕДИНЯЕТ ВСЕ<br></br> ДОСТУПНЫЕ КАНАЛЫ{" "}
          <br></br>
          СВЯЗИ В ЕДИНЫЙ <br></br> ВИРТУАЛЬНЫЙ КАНАЛ, СУММИРУЕТ СКОРОСТЬ
          ПЕРЕДАЧИ ДАННЫХ И ПОВЫШАЕТ НАДЕЖНОСТЬ СОЕДИНЕНИЯ
        </p>
        <div>
          <button className="uppercase font-medium text-sm text-center w-[305px] h-9 rounded-[30px] bg-[#00E4F0]">
            Оставить заявку
          </button>
        </div>
        <p className="text-[18px] w-[305px] text-white">
          Оставьте заявку и с вами свяжется менеджер и договорится о запуске
          пилота. Без необходимости отключения от текущего <br></br> провайдера
          и заключения <br></br> договора. Все цены рассчитываются индивидуально
          под клиента
        </p>
      </div>
      <div className="hidden xl:flex flex-col pl-[3%] pr-[3%] pb-[2%] pt-[2%] justify-between xl:h-[452px] flex-2 border border-[#00E4F0] rounded-lg bg-[linear-gradient(60deg,#000000_45%,#00E4F0_100%)]">
        <p className="uppercase text-white text-[26px] leading-[35px]">
          РЕШЕНИЕ{" "}
          <span className="text-[38px] tracking-normal lowercase">mrnet</span> С
          ТЕХНОЛОГИЕЙ BONDING ОБЪЕДИНЯЕТ ВСЕ ДОСТУПНЫЕ КАНАЛЫ СВЯЗИ В ЕДИНЫЙ
          ВИРТУАЛЬНЫЙ КАНАЛ, СУММИРУЕТ СКОРОСТЬ ПЕРЕДАЧИ ДАННЫХ И ПОВЫШАЕТ
          НАДЕЖНОСТЬ СОЕДИНЕНИЯ
        </p>
        <div>
          <button className="uppercase text-sm text-center border-none text-black font-medium w-[334px] rounded-[30px] bg-[#00E4F0] h-9">
            оставить заявку
          </button>
        </div>
        <p className="text-[18px] text-white">
          Оставьте заявку и с вами свяжется менеджер и договорится о запуске
          пилота.<br></br> Без необходимости отключения от текущего провайдера и
          заключения договора.<br></br> Все цены рассчитываются индивидуально под клиента
        </p>
      </div>
    </section>
  );
}
