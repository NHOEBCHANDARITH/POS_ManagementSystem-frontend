import {
  Keyboard,
  Mouse,
  Monitor,
  Cable,
  Package,
  Headphones,
  Camera,
  Speaker,
  Laptop,
  Cpu,
} from "lucide-react";
export default function ProductIcon({ product: p }) {
  const Icon =
    [
      [/keyboard|keychron/i, Keyboard],
      [/mouse|mice/i, Mouse],
      [/monitor/i, Monitor],
      [/cable|charger/i, Cable],
      [/headset/i, Headphones],
      [/cam/i, Camera],
      [/speaker/i, Speaker],
      [/laptop|asus/i, Laptop],
      [/ssd/i, Cpu],
    ].find(([re]) => re.test(p.name))?.[1] || Package;
  return (
    <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200">
      {p.image ? (
        <img src={p.image} alt="" loading="lazy" decoding="async" className="size-full object-contain" />
      ) : (
        <Icon size={21} />
      )}
    </span>
  );
}
