import Image from "next/image";
import Logo from "@/public/Vector.svg";
import MobileLogo from "@/public/Vector (1).svg";

export function Navigation() {
  return (
    <div className="flex justify-between">
      <div className="w-60 md:items-end md:flex md:flex-2 md:flex-row">
        <Image className="hidden md:inline" src={Logo} alt="mrnet" />
        <div className="w-fit mt-4 flex flex-col md:hidden">
          <Image src={MobileLogo} alt="mrnet" />
          <div className="flex mt-2 justify-between tracking-widest text-[#00E4F0] text-sm uppecase">
            <span>+ 7</span>
            <span>(800)</span>
            <span>600-35-38</span>
          </div>
        </div>
        <div className="hidden h-6 w-40 md:flex items-end relative left-[3%]">
          <span className="text-[#00E4F0] relative top-1 block w-40 text-sm md:text-xs uppercase">
            + 7 (800) 600-35-38
          </span>
        </div>
      </div>
      <nav className="hidden md:flex flex-3 items-end relative top-1">
        <ul className="flex relative w-full justify-between text-white text-xs uppercase tracking-[9%]">
          <li className="relative">
            <span className="inline-block w-1.5 h-1.5 bg-[#00E4F0] bottom-4 left-[50%] absolute"></span>
            Технология
          </li>
          <li>Платформа управления</li>
          <li>тест-драйв</li>
          <li>наша сеть</li>
          <li className="text-[#00E4F0]">оставить заявку</li>
        </ul>
      </nav>
      <section className="md:hidden mt-7 *:bg-[#00E4F0]">
        <div className="w-7 h-px"></div>
        <div className="w-7 h-px mt-3"></div>
      </section>
    </div>
  );
}
