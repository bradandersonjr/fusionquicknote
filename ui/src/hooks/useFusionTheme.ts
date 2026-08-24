import { useEffect } from "react"
import { onPythonMessage } from "@/lib/fusion-bridge"

/**
 * Keeps the UI on the same theme as Fusion.
 *
 * Fusion has three UI themes and all three are distinct: Light Gray, Dark Blue
 * (the default) and the hidden Dark Gray. The token blocks for each live in
 * src/index.css, selected by a data-theme attribute on <html>, and their
 * neutrals are read from Fusion's own theme files -- which is what makes a
 * docked palette match the panels beside it.
 *
 * Python would own the value if it sent one -- see `PUSH_THEME` in
 * fusion-bridge.ts. `Fusion Notion Notes.py` does not currently resolve or
 * push Fusion's theme preference, so in practice this hook never fires and
 * the palette stays on the bare :root block (Dark Blue). It is wired up
 * anyway, unchanged from the sibling add-ins, so that adding theme support
 * on the Python side later is a one-line change here for free.
 *
 * Outside Fusion (`npm run dev`) the mock reports dark-blue, which is also
 * what the bare :root block renders.
 */

export type FusionTheme = "light" | "dark-blue" | "dark-gray"

const THEMES: readonly FusionTheme[] = ["light", "dark-blue", "dark-gray"]
const DEFAULT_THEME: FusionTheme = "dark-blue"

export function applyTheme(name: string | undefined): FusionTheme {
  const theme = (THEMES as readonly string[]).includes(name ?? "")
    ? (name as FusionTheme)
    : DEFAULT_THEME

  const root = document.documentElement
  root.setAttribute("data-theme", theme)

  // shadcn's own convention, kept in sync so any `dark:` Tailwind variant in
  // the codebase resolves correctly rather than silently staying light.
  root.classList.toggle("dark", theme !== "light")

  return theme
}

export function useFusionTheme() {
  useEffect(() => {
    return onPythonMessage("PUSH_THEME", (dataJson) => {
      try {
        const { theme } = JSON.parse(dataJson) as { theme?: string }
        if (theme) applyTheme(theme)
      } catch {
        // A malformed payload must not blank the UI; the current theme stands.
      }
    })
  }, [])
}
