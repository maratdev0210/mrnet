import { StaticImageData } from "next/image";

export interface SolutionProps {
  image: StaticImageData | null;
  imageSteps: StaticImageData;
  additionalImageSteps: StaticImageData | null;
  heading: string;
  additionalHeading: string | null;
  paragraph: string;
  highlightedParagraph: boolean;
  disclaimer: boolean;
  className: string;
}
