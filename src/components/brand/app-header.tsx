import * as React from "react"

import { cn } from "@/lib/utils"

interface AppHeaderProps
  extends Omit<React.ComponentProps<"header">, "title"> {
  title: string
  /** For example the condominium name. */
  subtitle?: string
  /** Right-side slot: an action or an avatar. */
  right?: React.ReactNode
}

/** Top app bar on the green-900 app surface. */
function AppHeader({ title, subtitle, right, className, ...props }: AppHeaderProps) {
  return (
    <header
      data-slot="app-header"
      className={cn(
        "flex items-center justify-between bg-surface-app px-5 py-[18px] text-text-on-dark",
        className
      )}
      {...props}
    >
      <div className="min-w-0">
        <div className="truncate font-heading text-(length:--text-title) font-bold">
          {title}
        </div>
        {subtitle && (
          <div className="truncate font-sans text-(length:--text-body-sm) text-text-on-dark-muted">
            {subtitle}
          </div>
        )}
      </div>
      {right}
    </header>
  )
}

export { AppHeader }
export type { AppHeaderProps }
