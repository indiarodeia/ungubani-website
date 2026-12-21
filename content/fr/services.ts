import { HardHat, Building2, Layers, Blocks, Waves, Droplets } from "lucide-react";
import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "lsf",
    icon: Layers,
    title: "LSF Ingénierie",
    description: "Solutions constructives modernes, efficaces et durables.",
    href: "/fr/lsf",
  },
  {
    id: "construcao-civil",
    icon: HardHat,
    href: "/fr/services/construcao-civil",
    title: "Construction Civile",
    description:
      "Réalisation d'ouvrages résidentiels, commerciaux et industriels, garantissant des normes élevées de qualité, de sécurité et d'efficacité.",
  },
  {
    id: "obras-publicas",
    icon: Building2,
    href: "/fr/services/obras-publicas",
    title: "Travaux Publics",
    description:
      "Réalisation d'infrastructures et d'équipements publics avec une rigueur technique élevée.",
  },
  {
    id: "betao-celular",
    icon: Blocks,
    href: "/fr/services/betao-celular",
    title: "Béton Cellulaire",
    description: "Fabrication et pose de panneaux et de blocs en béton cellulaire.",
  },
  {
    id: "projecao-espumas",
    icon: Waves,
    href: "/fr/services/projecao-espumas",
    title: "Projection de Mousse",
    description: "Systèmes d'isolation thermique et acoustique.",
  },
  {
    id: "impermeabilizacoes",
    icon: Droplets,
    href: "/fr/services/impermeabilizacoes",
    title: "Étanchéité",
    description: "Pose de membranes et solutions techniques d'étanchéité.",
  },
];
