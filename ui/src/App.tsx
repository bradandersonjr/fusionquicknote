import { useEffect, useRef, useState } from "react"

import { DatabaseUrlCard } from "@/components/DatabaseUrlCard"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { OpenMethodCard } from "@/components/OpenMethodCard"
import { Toast } from "@/components/Toast"
import { Button } from "@/components/ui/button"
import { useFusionTheme } from "@/hooks/useFusionTheme"
import { useNotionState } from "@/hooks/useNotionState"
import { openUrl, sendToPython } from "@/lib/fusion-bridge"
import { sanitizeUrl } from "@/lib/url"

function App() {
  const state = useNotionState()

  // Follow Fusion's UI theme, same as every other add-in in this family.
  // Fusion Notion Notes.py does not currently resolve or push a theme, so in
  // practice this never fires -- see the comment in useFusionTheme.ts.
  useFusionTheme()

  // Python is authoritative: every PUSH_STATE replaces the form outright,
  // matching the original page's "always set the value, even if empty." This
  // resets the local fields whenever a new `state` object arrives, using
  // React's render-time "adjusting state when a value changes" pattern
  // (https://react.dev/learn/you-might-not-need-an-effect) rather than an
  // effect, so a push cannot cause an extra render pass or a visible flash
  // of stale values.
  const [syncedState, setSyncedState] = useState(state)
  const [databaseUrl, setDatabaseUrl] = useState(state.databaseUrl)
  const [method, setMethod] = useState(state.defaultMethod)
  if (state !== syncedState) {
    setSyncedState(state)
    setDatabaseUrl(state.databaseUrl)
    setMethod(state.defaultMethod)
  }

  const [toast, setToast] = useState({ message: "", visible: false })
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  function showToast(message: string) {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast({ message, visible: true })
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3000)
  }

  function handleSave() {
    const sanitized = sanitizeUrl(databaseUrl.trim())
    if (sanitized !== databaseUrl) setDatabaseUrl(sanitized)

    sendToPython("savePreferences", { databaseUrl: sanitized, defaultMethod: method })

    const methodText = method === "web" ? "Web Browser" : "Desktop App"
    showToast(`Settings saved! Default: ${methodText}`)
  }

  // Ctrl/Cmd+S, and a bare Enter that isn't focused on a button, both save --
  // preserved from the original hand-written page.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "s" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault()
        handleSave()
      } else if (event.key === "Enter" && !event.shiftKey && !event.ctrlKey && !event.metaKey) {
        if (document.activeElement?.tagName !== "BUTTON") {
          event.preventDefault()
          handleSave()
        }
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
    // handleSave closes over databaseUrl/method, so it must be current on
    // every keystroke -- re-registering per render is cheap here, there is
    // exactly one listener and the page is small.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [databaseUrl, method])

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background p-3 text-foreground">
        <div className="mx-auto max-w-xl">
          <div className="mb-6">
            <h1 className="mb-1.5 font-heading text-2xl font-bold tracking-tight">
              Fusion Notion Notes
            </h1>
            <p className="text-sm text-muted-foreground">
              Configure your database and default behavior
            </p>
          </div>

          <div className="mb-4">
            <DatabaseUrlCard
              value={databaseUrl}
              onChange={setDatabaseUrl}
              onOpenNotion={() => sendToPython("openNotionForUrl")}
            />
          </div>

          <div className="mb-4">
            <OpenMethodCard
              method={method}
              onSelect={setMethod}
              hasDesktop={state.hasDesktop}
              desktopPath={state.desktopPath}
            />
          </div>

          <Button onClick={handleSave} size="lg" className="h-11 w-full text-sm font-semibold">
            Save Settings
          </Button>

          <div className="mt-6 border-t pt-5 text-center">
            <p className="text-xs text-muted-foreground">
              Made by{" "}
              <button
                type="button"
                onClick={() => openUrl("https://www.bradandersonjr.com")}
                className="cursor-pointer font-medium text-foreground underline underline-offset-2 hover:text-primary"
              >
                @bradandersonjr
              </button>
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              If you'd like to support the project, you can go to my{" "}
              <button
                type="button"
                onClick={() => openUrl("https://ko-fi.com/bradandersonjr")}
                className="cursor-pointer font-medium text-foreground underline underline-offset-2 hover:text-primary"
              >
                Ko-fi
              </button>
            </p>
          </div>
        </div>

        <Toast message={toast.message} visible={toast.visible} />
      </div>
    </ErrorBoundary>
  )
}

export default App
