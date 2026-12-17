import * as React from "react"

import { Icon } from "@/components/brand/icon"
import type { IconName } from "@/components/brand/icon-registry"
import { cn } from "@/lib/utils"

interface BottomNavItem {
  key: string
  icon: IconName
  label: string
}

const defaultBottomNavItems: BottomNavItem[] = [
  { key: "home", icon: "house", label: "Início" },
  { key: "moradores", icon: "building-2", label: "Unidades" },
  { key: "reservas", icon: "calendar", label: "Reservas" },
  { key: "votacao", icon: "vote", label: "Votação" },
  { key: "perfil", icon: "user", label: "Perfil" },
]

interface BottomNavProps
  extends Omit<React.ComponentProps<"nav">, "onChange"> {
  /** Key of the active tab. */
  active?: string
  onChange?: (key: string) => void
  /** Tabs to show. Defaults to the resident app's five tabs. */
  items?: BottomNavItem[]
}

/** Bottom tab bar of the resident mobile app (green-950 surface). */
function BottomNav({
  active = "home",
  onChange,
  items = defaultBottomNavItems,
  className,
  ...props
}: BottomNavProps) {
  return (
    <nav
      data-slot="bottom-nav"
      aria-label="Navegação principal"
      className={cn(
        "flex items-center justify-around border-t border-border-on-dark bg-green-950 px-1.5 pt-2.5 pb-3.5",
        className
      )}
      {...props}
    >
      {items.map((item) => {
        const isActive = item.key === active
        return (
          <button
            key={item.key}
            type="button"
            aria-current={isActive ? "page" : undefined}
            onClick={() => onChange?.(item.key)}
            className={cn(
              "flex min-h-11 min-w-11 flex-col items-center gap-1 rounded-md p-1 transition-[filter,transform] duration-(--duration-fast) ease-standard outline-none hover:brightness-110 focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97]",
              isActive ? "text-orange-500" : "text-text-on-dark-muted"
            )}
          >
            <Icon name={item.icon} size={22} />
            <span className="font-sans text-[10px] font-semibold">
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

export { BottomNav }
export type { BottomNavItem, BottomNavProps }
