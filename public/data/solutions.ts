import { SolutionProps } from "@/lib/types/solutions.type";
import LevitatingImage from "@/public/8649031fd9e6004a2f5c97bd73d42471c2638024.jpg";
import Group75 from "@/public/Group 75.svg";
import Group78 from "@/public/Group 78.svg";
import Group89 from "@/public/Group 89.svg";
import Group90 from "@/public/Group 90.svg";

export const SOLUTION_DATA: (SolutionProps & { id: number })[] = [
  {
    id: 0,
    className: "xl:w-[55%]",
    image: LevitatingImage,
    imageSteps: Group89,
    additionalImageSteps: null,
    heading: "мультироутер",
    additionalHeading: null,
    paragraph:
      "Подключается к LTE-соединениям и передает данные параллельно по нескольким независимым каналам связи. Скорость суммируется — до 250 Мбит/с с четырех каналов связи",
    highlightedParagraph: false,
    disclaimer: false,
  },
  {
    id: 1,
    className: "xl:w-[31%]",
    image: null,
    imageSteps: Group90,
    additionalImageSteps: null,
    heading: "ПО «Бондинг»",
    additionalHeading: "(№ 25726 Реестр Российского программного обеспечения)",
    paragraph:
      "Обеспечивает передачу данных с Мультироутера с использованием одновременно всех подключенных каналов до «суммирующего сервера» и обратно. Суммирующий сервер можно установить на ресурсах клиента. C / C++ / Bash",
    highlightedParagraph: true,
    disclaimer: true,
  },
  {
    id: 2,
    className: "xl:w-full",
    image: null,
    imageSteps: Group75,
    additionalImageSteps: Group78,
    heading: "ПО «Платформа управления сетевыми устройствами»",
    additionalHeading: "(№ 25623 Реестр Российского программного обеспечения)",
    paragraph:
      "Web-интерфейс с дашбордом для мониторинга и удаленного управления мультироутеров mrnet и настройки сети. Python / JavaScript / TypeScript",
    highlightedParagraph: true,
    disclaimer: true,
  },
];
