import {
  Cloud,
  Feather,
  Flower2,
  Gift,
  HandHeart,
  Heart,
  House,
  Leaf,
  Mail,
  Moon,
  Music2,
  Smile,
  Sparkles,
  Star,
  Sun,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/content/types";

function LotusIcon({ className, strokeWidth = 1.5 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20c-3-2-4.5-5-4.5-8.5C7.5 8 9.5 5 12 3.5 14.5 5 16.5 8 16.5 11.5 16.5 15 15 18 12 20Z" />
      <path d="M12 20c-4 0-8-2.5-9-7 2.5-.5 5 0 6.5 1.5" />
      <path d="M12 20c4 0 8-2.5 9-7-2.5-.5-5 0-6.5 1.5" />
    </svg>
  );
}

const map: Record<Exclude<IconName, "lotus">, LucideIcon> = {
  heart: Heart,
  feather: Feather,
  flower: Flower2,
  sparkles: Sparkles,
  moon: Moon,
  sun: Sun,
  star: Star,
  leaf: Leaf,
  gift: Gift,
  smile: Smile,
  hand: HandHeart,
  mail: Mail,
  flute: Music2,
  cloud: Cloud,
  home: House,
};

export function CardIcon({ name = "heart", className }: { name?: IconName; className?: string }) {
  if (name === "lotus") return <LotusIcon className={className} />;
  const Icon = map[name] ?? Heart;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}
