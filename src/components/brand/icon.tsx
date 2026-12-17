import { icons, type IconName } from "@/components/brand/icon-registry"
import type { LucideProps } from "lucide-react"

interface IconProps extends Omit<LucideProps, "ref"> {
  /** Lucide icon name from the design system set (see `iconNames`). */
  name: IconName
  /** Accessible label. Omit for decorative icons: they are hidden from screen readers. */
  title?: string
}

/** Outline icon (2px stroke) that follows the surrounding text colour. */
function Icon({ name, size = 24, strokeWidth = 2, title, ...props }: IconProps) {
  const Component = icons[name]
  return (
    <Component
      data-slot="icon"
      data-icon={name}
      size={size}
      strokeWidth={strokeWidth}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    />
  )
}

export { Icon }
export type { IconProps }
