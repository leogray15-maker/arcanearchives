# The Arcane Archives — Member Platform (Static)

Dark, purple-accented member platform matching the design language of The Arcane Archives.

## Pages included

| File | Description |
|------|-------------|
| `index.html` | Public landing page (hero + membership card + realms) |
| `login.html` | Member login (demo auth via localStorage) |
| `dashboard.html` | Member dashboard with today’s tasks + card + platform overview |
| `vault.html` | Full vault with 4 realms and protocols list |
| `store.html` | Members-only Arcane Store |
| `styles.css` | Shared design system |

## Quick deploy on Vercel

1. Download / unzip this folder.
2. Go to [vercel.com](https://vercel.com) → Add New Project.
3. Import the folder (or push to a GitHub repo and import the repo).
4. Framework Preset: **Other** (or leave blank).
5. Click Deploy.

Your site will be live in under a minute.

## Demo login

Any email + password works in this static version.  
It simply sets a localStorage flag and redirects to the dashboard.

**For production** replace the login form with:
- Clerk
- Supabase Auth
- Auth0
- or a custom Vercel serverless function

## Connecting Notion (content / gating)

Recommended paths:

1. **Fastest** — Use Super.so / Potion / NotionSites to turn selected Notion pages into password-protected member areas, then link them from the Vault.
2. **More control** — Add a small Vercel serverless function that:
   - Verifies the user session
   - Uses a Notion Internal Integration token to fetch specific page content
   - Returns it only to authenticated members

Keep the heavy content (modules, protocols) in Notion or your preferred CMS and surface it behind the login gate.

## Next steps you may want

- Real authentication
- Membership card physical fulfilment workflow
- Made-to-order / print-on-demand for the Store
- Watchtower & War Room live embeds
- Daily Insight claim system

---

Built to match the visual language of the existing Arcane Archives screenshots (dark surfaces, purple accents, membership card aesthetic, sidebar navigation).
