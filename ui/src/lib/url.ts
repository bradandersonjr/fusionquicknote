/**
 * Strips the `?source=copy_link` query param Notion appends to a URL copied
 * via its "Copy Link" menu item -- harmless to keep, but noise in a URL the
 * user will look at again later.
 *
 * Falls back to a regex when the input does not parse as a URL at all
 * (`new URL()` throws on a bare fragment), so a save never silently discards
 * whatever the user pasted.
 */
export function sanitizeUrl(url: string): string {
  if (!url) return url

  try {
    const parsed = new URL(url)
    if (parsed.searchParams.get("source") === "copy_link") {
      parsed.searchParams.delete("source")
      parsed.search = parsed.searchParams.toString()
    }
    return parsed.toString()
  } catch {
    return url
      .replace(/([?&])source=copy_link(&?)/, (_match, leading: string, trailing: string) =>
        leading === "?" && trailing ? "?" : ""
      )
      .replace(/[?&]$/, "")
  }
}
