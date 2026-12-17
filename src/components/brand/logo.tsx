import * as React from "react"

import horizontalOnDark from "../../../public/logos/pequenocondo-horizontal.svg?inline"
import horizontalOnLight from "../../../public/logos/pequenocondo-horizontal-on-light.svg?inline"
import markOnDark from "../../../public/logos/pequenocondo-mark.svg?inline"
import markOnLight from "../../../public/logos/pequenocondo-mark-on-light.svg?inline"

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
 * half the mark's width on every side.
 */
function Logo({
  variant = "horizontal",
  tone = "on-dark",
  alt = "PequenoCondo",
  className,
  height,
  ...props
}: LogoProps) {
  return (
    <img
      data-slot="logo"
      data-variant={variant}
      data-tone={tone}
      src={sources[variant][tone]}
      alt={alt}
      height={height ?? 40}
      className={cn("block w-auto max-w-none", className)}
      {...props}
    />
  )
}

export { Logo }
export type { LogoProps, LogoTone, LogoVariant }
