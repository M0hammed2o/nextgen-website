import { Boxes, Building2, Cctv, Code2, Dumbbell, HardHat, MessageCircle, Radar, Truck, Users, UtensilsCrossed, type LucideProps } from "lucide-react";
import type { SolutionIcon as IconName } from "@/content/solutions";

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
} satisfies Record<IconName, unknown>;

export const SolutionIcon = ({ name, ...props }: { name: IconName } & LucideProps) => {
  const Icon = map[name];
  return <Icon aria-hidden="true" strokeWidth={1.75} {...props} />;
};
