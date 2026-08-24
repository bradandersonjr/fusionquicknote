import { CheckCircle2 } from "lucide-react"

import { cn } from "@/lib/utils"

/** The save confirmation. Slides in from the right, then back out after 3s. */
export function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed right-6 top-6 flex min-w-64 items-center gap-3 rounded-xl border bg-card px-5 py-4 text-card-foreground shadow-2xl transition-transform duration-300 ease-in-out",
        visible ? "translate-x-0" : "translate-x-[200%]"
      )}
    >
      <CheckCircle2 className="size-6 shrink-0 text-emerald-500" aria-hidden />
      <span className="text-sm font-medium">{message}</span>
    </div>
  )
}
