import type { ReactNode } from "react"
import { Globe, Info, Monitor } from "lucide-react"

import { cn } from "@/lib/utils"
import type { OpenMethod } from "@/types"

/**
 * Web Browser vs. Desktop App, plus a status box explaining what Python
 * found when it looked for the desktop app's `notion://` protocol handler.
 *
 * Two plain buttons rather than a Radix ToggleGroup: there are exactly two,
 * mutually exclusive, always-one-selected options, so a roving-tabindex
 * widget buys nothing a `border-primary` style swap does not already give.
 */
export function OpenMethodCard({
  method,
  onSelect,
  hasDesktop,
  desktopPath,
}: {
  method: OpenMethod
  onSelect: (method: OpenMethod) => void
  hasDesktop: boolean
  desktopPath: string | null
}) {
  return (
    <div className="rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
      <label className="mb-3.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
        Default Open Method
      </label>

      <div className="flex gap-2.5">
        <MethodButton
          active={method === "web"}
          onClick={() => onSelect("web")}
          icon={<Globe className="size-4" />}
          label="Web Browser"
        />
        <MethodButton
          active={method === "desktop"}
          onClick={() => onSelect("desktop")}
          icon={<Monitor className="size-4" />}
          label="Desktop App"
        />
      </div>

      {hasDesktop && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border bg-muted/40 p-3">
          <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="mb-1 text-xs font-semibold text-foreground">Desktop App Detected</p>
            <p className="break-all text-xs text-muted-foreground">
              {desktopPath || "Installation path not available"}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

function MethodButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex flex-1 items-center justify-center gap-3 rounded-lg border-2 p-3.5 text-sm font-semibold transition-all",
        active
          ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
          : "border-input bg-background text-foreground hover:border-foreground/30 hover:bg-accent"
      )}
    >
      {icon}
      {label}
    </button>
  )
}
