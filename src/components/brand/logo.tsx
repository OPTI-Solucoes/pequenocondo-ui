import * as React from "react"

import horizontalOnDark from "@/assets/logos/pequenocondo-horizontal.svg?inline"
import horizontalOnLight from "@/assets/logos/pequenocondo-horizontal-on-light.svg?inline"
import markOnDark from "@/assets/logos/pequenocondo-mark.svg?inline"
import markOnLight from "@/assets/logos/pequenocondo-mark-on-light.svg?inline"

import { cn } from "@/lib/utils"

type LogoVariant = "horizontal" | "mark"
type LogoTone = "on-dark" | "on-light"

const sources: Record<LogoVariant, Record<LogoTone, string>> = {
  horizontal: { "on-dark": horizontalOnDark, "on-light": horizontalOnLight },
  mark: { "on-dark": markOnDark, "on-light": markOnLight },
}

interface LogoProps extends Omit<React.ComponentProps<"img">, "src"> {
  /** `horizontal` is the mark + wordmark lockup (min 28px tall); `mark` is the mark alone (min 24px tall). */
  variant?: LogoVariant
  /** Ground the logo sits on. `on-dark`: green-900/950/800. `on-light`: cream-50/100/200 and white. */
  tone?: LogoTone
}

/**
 * PequenoCondo logo. Picks the official SVG for the ground it sits on; never
 * recolour, outline, shadow, stretch or rotate it, and keep clear space of
 * half the mark's width on every side. Height defaults to 40px through the `h-10`
 * class (the HTML `height` attribute alone loses to Tailwind's preflight
 * `img { height: auto }`); pass `height` or an `h-*` class to resize, keeping at
 * least 28px (horizontal) or 24px (mark). Width follows the aspect ratio.
 */
function Logo({
  variant = "horizontal",
  tone = "on-dark",
  alt = "PequenoCondo",
  className,
  height,
  style,
  ...props
}: LogoProps) {
  return (
    <img
      data-slot="logo"
      data-variant={variant}
      data-tone={tone}
      src={sources[variant][tone]}
      alt={alt}
      height={height}
      style={height === undefined ? style : { height, ...style }}
      className={cn("block h-10 w-auto shrink-0", className)}
      {...props}
    />
  )
}

export { Logo }
export type { LogoProps, LogoTone, LogoVariant }
