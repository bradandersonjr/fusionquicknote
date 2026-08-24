/**
 * The dev mock: a stand-in for Python's `PaletteCommandHandler`, used by
 * `npm run dev`.
 *
 * Its own module so production can drop it whole. fusion-bridge imports
 * this lazily behind `import.meta.env.DEV`, which Vite replaces with a
 * literal `false` when building, letting Rollup eliminate both the import
 * and everything below.
 */

import type { IncomingAction, OutgoingAction } from "./fusion-bridge"
import type { NotionState } from "@/types"

/** Handlers are owned by fusion-bridge; the mock is handed a dispatcher. */
type Dispatch = (action: IncomingAction, dataJson: string) => void

let dispatch: Dispatch = () => {}

/** Called once by fusion-bridge in dev, to wire the mock to its handlers. */
export function setMockDispatch(fn: Dispatch) {
  dispatch = fn
}

function deliver(action: IncomingAction, payload: unknown) {
  setTimeout(() => dispatch(action, JSON.stringify(payload)), 120)
}

let mockState: NotionState = {
  databaseUrl: "https://www.notion.so/myworkspace/Project-Notes-2f01e7fec78a80aa9198fd6ebcf4b488",
  defaultMethod: "web",
  hasDesktop: true,
  desktopPath: "/Applications/Notion.app",
}

export function mockRespond(action: OutgoingAction, data: Record<string, unknown>) {
  if (action === "ready") {
    deliver("PUSH_STATE", mockState)
    return
  }

  if (action === "savePreferences") {
    mockState = {
      ...mockState,
      databaseUrl: typeof data.databaseUrl === "string" ? data.databaseUrl : mockState.databaseUrl,
      defaultMethod: data.defaultMethod === "desktop" ? "desktop" : "web",
    }
    return
  }

  // openNotionForUrl / openUrl open a real browser tab in Fusion; there is
  // nothing for the mock to simulate for either one.
}
