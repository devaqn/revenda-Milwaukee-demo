import { Layers, Drill, Wrench, Zap, BatteryCharging, Flashlight, Boxes, type LucideProps } from "lucide-react";

const map = {
  combo: Layers,
  drill: Drill,
  impact: Wrench,
  saw: Zap,
  battery: BatteryCharging,
  light: Flashlight,
  box: Boxes,
} as const;

export type IconKey = keyof typeof map;

export function CategoryIcon({ icon, ...props }: { icon: string } & LucideProps) {
  const Cmp = map[icon as IconKey] ?? Layers;
  return <Cmp {...props} />;
}
