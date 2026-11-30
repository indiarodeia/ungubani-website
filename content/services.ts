import { HardHat, Building2, Layers, Blocks, Waves, Droplets } from "lucide-react";
import type { Service } from "./types";

export const services: Service[] = [
  {
    id: "construcao-civil",
    icon: HardHat,
    href: "/pt/services/construcao-civil",
    title: "Construção Civil",
    description:
      "Execução de obras residenciais, comerciais e industriais, garantindo elevados padrões de qualidade, segurança e eficiência.",
  },
  {
    id: "obras-publicas",
    icon: Building2,
    href: "/pt/services/obras-publicas",
    title: "Obras Públicas",
    description:
      "Execução de infraestruturas e equipamentos públicos com elevado rigor técnico.",
  },
  {
    id: "lsf",
    icon: Layers,
    title: "LSF Engenheirado",
    description: "Soluções construtivas modernas, eficientes e sustentáveis.",
    href: "/pt/lsf",
  },
  {
    id: "betao-celular",
    icon: Blocks,
    href: "/pt/services/betao-celular",
    title: "Betão Celular",
    description: "Fabrico e aplicação de placas e blocos em betão celular.",
  },
  {
    id: "projecao-espumas",
    icon: Waves,
    href: "/pt/services/projecao-espumas",
    title: "Projeção de Espumas",
    description: "Sistemas de isolamento térmico e acústico.",
  },
  {
    id: "impermeabilizacoes",
    icon: Droplets,
    href: "/pt/services/impermeabilizacoes",
    title: "Impermeabilizações",
    description: "Aplicação de telas e soluções técnicas de impermeabilização.",
  },
];
