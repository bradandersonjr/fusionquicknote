/**
 * The palette's view of the add-in's configuration.
 *
 * Produced by Python's `send_state_to_palette()` in `Fusion Notion Notes.py`
 * and delivered as the `PUSH_STATE` payload. Changing a field here means
 * changing that function too.
 */

export type OpenMethod = "web" | "desktop"

export interface NotionState {
  databaseUrl: string
  defaultMethod: OpenMethod
  /** Whether the Notion desktop app's `notion://` protocol handler was found. */
  hasDesktop: boolean
  /** Path to the desktop app executable, when it could be resolved. Windows only. */
  desktopPath: string | null
}
