import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ShowItem } from "@/lib/showcase";

/** One poster-style card: a 3D service icon on a soft panel, or a screenshot from our work. */
export default function ShowCard({
  item,
  className,
  sizes = "220px",
  priority,
  showLabel = true,
}: {
  item: ShowItem;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[3/4] w-full overflow-hidden rounded-[14px] shadow-[0_1px_0_rgb(255_255_255/0.7)_inset,0_24px_48px_-20px_rgb(11_17_32/0.35)]",
        item.kind === "service" ? "bg-[linear-gradient(165deg,#ffffff_0%,#e9effb_100%)]" : "bg-ink",
        className
      )}
    >
      {item.kind === "service" ? (
        <Image src={item.src} alt={item.alt} fill sizes={sizes} priority={priority} className="object-contain p-[10%] pb-[22%]" />
      ) : (
        <Image src={item.src} alt={item.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      )}
      {showLabel && (
        <span
          className={cn(
            "mono-label absolute inset-x-0 bottom-0 px-[8%] pb-[7%] text-[clamp(7px,0.8vw,10px)]",
            item.kind === "service" ? "text-ink/70" : "bg-gradient-to-t from-black/60 to-transparent pt-[20%] text-white/85"
          )}
        >
          {item.label}
        </span>
      )}
    </div>
  );
}
