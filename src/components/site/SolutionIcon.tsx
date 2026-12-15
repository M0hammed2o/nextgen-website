import {
  Bot, Box, Boxes, Building2, Cctv, ClipboardCheck, Code2, Compass, Droplets, Dumbbell, Factory, HardHat, Landmark,
  Lightbulb, MessageCircle, Network, Plug, Radar, ShieldCheck, Truck, Users, UtensilsCrossed, type LucideProps,
} from "lucide-react";
import type { SolutionIconName } from "@/content/types";

const map = {
  utensils: UtensilsCrossed,
  message: MessageCircle,
  dumbbell: Dumbbell,
  building: Building2,
  truck: Truck,
  hardhat: HardHat,
  boxes: Boxes,
  users: Users,
  code: Code2,
  cctv: Cctv,
  radar: Radar,
  bot: Bot,
  factory: Factory,
  droplets: Droplets,
  landmark: Landmark,
  clipboard: ClipboardCheck,
  cube: Box,
  shield: ShieldCheck,
  network: Network,
  compass: Compass,
  plug: Plug,
  lightbulb: Lightbulb,
} satisfies Record<SolutionIconName, unknown>;

export const SolutionIcon = ({ name, ...props }: { name: SolutionIconName } & LucideProps) => {
  const Icon = map[name];
  return <Icon aria-hidden="true" strokeWidth={1.75} {...props} />;
};
