import { useRef } from "react"
import { ExternalLink, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { openUrl } from "@/lib/fusion-bridge"

/**
 * The database URL field, plus the two ways to find one: a button that opens
 * Notion itself (desktop app if detected, else the browser -- Python decides
 * which), and the static copy-link instructions for people who prefer to
 * read rather than click through.
 */
export function DatabaseUrlCard({
  value,
  onChange,
  onOpenNotion,
}: {
  value: string
  onChange: (value: string) => void
  onOpenNotion: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
      <label
        htmlFor="databaseUrl"
        className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground"
      >
        Database URL
      </label>

      <div className="relative">
        <Input
          ref={inputRef}
          id="databaseUrl"
          type="text"
          autoFocus
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Paste your Notion database URL here..."
          className="pr-11"
        />
        <button
          type="button"
          onClick={() => {
            onChange("")
            inputRef.current?.focus()
          }}
          title="Clear URL"
          aria-label="Clear URL"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="gap-2 text-xs font-medium"
          onClick={onOpenNotion}
        >
          <ExternalLink className="size-3" />
          Open Notion to find database URL
        </Button>
        <span className="text-xs text-muted-foreground">
          New to Notion?{" "}
          <button
            type="button"
            onClick={() => openUrl("https://www.notion.com/")}
            className="cursor-pointer font-medium text-foreground underline underline-offset-2 hover:text-primary"
          >
            Get started
          </button>
        </span>
      </div>

      <div className="mt-2.5 rounded-lg border bg-muted/40 p-3">
        <p className="mb-2 text-xs font-semibold text-foreground">How to copy your database URL:</p>
        <ol className="list-inside list-decimal space-y-1.5 text-xs text-muted-foreground">
          <li>Open your desired Notion database</li>
          <li>
            Click on the <span className="font-medium text-foreground">3 dots (⋯)</span> in the top
            right corner of the database
          </li>
          <li>
            Select <span className="font-medium text-foreground">&quot;Copy Link&quot;</span> from the
            menu
          </li>
          <li>Paste the URL into the field above</li>
        </ol>
      </div>
    </div>
  )
}
