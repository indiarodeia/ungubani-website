import { HardHat, Building2, Layers, Blocks, Waves, Droplets } from "lucide-react";
import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "lsf",
    icon: Layers,
    title: "Engineered LSF",
    description: "Modern, efficient and sustainable light steel frame construction.",
    href: "/en/lsf",
  },
  {
    id: "construcao-civil",
    icon: HardHat,
    href: "/en/services/construcao-civil",
    title: "Civil Construction",
    description:
      "Execution of residential, commercial and industrial works, ensuring high standards of quality, safety and efficiency.",
  },
  {
    id: "obras-publicas",
    icon: Building2,
    href: "/en/services/obras-publicas",
    title: "Public Works",
    description:
      "Execution of infrastructure and public facilities with high technical rigour.",
  },
  {
    id: "betao-celular",
    icon: Blocks,
    href: "/en/services/betao-celular",
    title: "Cellular Concrete",
    description: "Manufacturing and application of cellular concrete panels and blocks.",
  },
  {
    id: "projecao-espumas",
    icon: Waves,
    href: "/en/services/projecao-espumas",
    title: "Foam Spraying",
    description: "Thermal and acoustic insulation systems.",
  },
  {
    id: "impermeabilizacoes",
    icon: Droplets,
    href: "/en/services/impermeabilizacoes",
    title: "Waterproofing",
    description: "Application of membranes and technical waterproofing solutions.",
  },
];
