import * as React from "react"

import { Icon } from "@/components/brand/icon"
import type { IconName } from "@/components/brand/icon-registry"
import { cn } from "@/lib/utils"

interface IconTileProps
  extends Omit<React.ComponentProps<"button">, "children"> {
  label: string
  icon: IconName
  /** Active tile is solid orange (the current section); the others are cream. */
  active?: boolean
}

/** Home-grid tile with an icon and an uppercase label (Moradores, Reservas, Votacao, Financas). */
function IconTile({
  label,
  icon,
  active = false,
  className,
  type = "button",
  ...props
}: IconTileProps) {
  return (
    <button
      type={type}
      data-slot="icon-tile"
      data-active={active || undefined}
      aria-pressed={active}
      className={cn(
        "flex h-24 w-37 flex-col items-center justify-center gap-2.5 rounded-md border-0 shadow-tile transition-[filter,transform] duration-(--duration-fast) ease-standard outline-none hover:brightness-[1.06] focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.96] disabled:pointer-events-none disabled:opacity-45",
        active
          ? "bg-surface-tile-active text-text-on-tile-active"
          : "bg-surface-tile-inactive text-text-on-tile-inactive",
        className
      )}
      {...props}
    >
      <Icon name={icon} size={28} className={active ? undefined : "opacity-85"} />
      <span className="font-heading text-[11px] font-bold tracking-(--tracking-wide) uppercase">
        {label}
      </span>
    </button>
  )
}

export { IconTile }
export type { IconTileProps }
