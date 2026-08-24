import { useEffect, useState } from "react"
import {
  addMessageHandler,
  installMessageHandler,
  signalReady,
} from "@/lib/fusion-bridge"
import type { NotionState } from "@/types"

const DEFAULT_STATE: NotionState = {
  databaseUrl: "",
  defaultMethod: "web",
  hasDesktop: false,
  desktopPath: null,
}

/**
 * The add-in's configuration, kept in step with Python.
 *
 * One message carries all of it: `PUSH_STATE`, sent on `ready` and again
 * whenever Python re-shows an already-loaded palette. There is no partial
 * update here the way BradsUtilityToolbox has `UTILITY_CHANGED` -- this form
 * has exactly one save action, so a full repaint on every push costs
 * nothing and keeps the state on both sides trivially in sync.
 *
 * Starts from DEFAULT_STATE rather than null, so the form renders
 * immediately instead of behind a loading state -- matching how the
 * original hand-written page always showed a usable, if empty, form.
 */
export function useNotionState() {
  const [state, setState] = useState<NotionState>(DEFAULT_STATE)

  useEffect(() => {
    const unsubscribe = addMessageHandler((action, dataJson) => {
      if (action !== "PUSH_STATE") return

      try {
        const next = JSON.parse(dataJson || "{}") as Partial<NotionState>
        setState({
          databaseUrl: next.databaseUrl ?? "",
          defaultMethod: next.defaultMethod === "desktop" ? "desktop" : "web",
          hasDesktop: Boolean(next.hasDesktop),
          desktopPath: next.desktopPath ?? null,
        })
      } catch {
        // A malformed payload must not blank a working form.
      }
    })

    // The handler must exist before `ready` goes out, or Python's reply
    // arrives with nothing listening for it.
    installMessageHandler()
    const stopAsking = signalReady()

    return () => {
      stopAsking()
      unsubscribe()
    }
  }, [])

  return state
}
