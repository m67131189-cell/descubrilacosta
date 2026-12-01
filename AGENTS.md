<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Application architecture

- Keep verified tourism content in browser-safe data modules separate from page components, so new listings do not require layout changes.
- Render the tourist map with Google Maps JavaScript (managed connector browser key) behind ClientOnly; the user asked to replace Leaflet/OSM.
- Keep named sections and entity details in separate TanStack routes; preserve previous published paths with redirects.
- Use asset pointer JSON imports for destination photography, so media remains managed by the project asset service.
- Keep director information source-linked and do not turn locality reference coordinates into establishment navigation pins.
- Official establishments live in src/data/official-directory.generated.ts, extracted from the six lacosta.tur.ar directories; regenerate it from the source instead of hand-editing rows.
- Enrich official records offline via the checkpointed Places script, stopping on billing/auth errors; persist only place IDs and time-limited coordinates, not ratings or other Places content, to avoid repeated public billable calls and prohibited caching.
- Map directory points reuse the official establishment records and accept only exact verified name/street-number/route/locality matches; map filters and selection live in URL search parameters so directory links share the same map state.
