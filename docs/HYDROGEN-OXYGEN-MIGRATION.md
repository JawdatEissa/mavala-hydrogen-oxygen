# Hydrogen / Oxygen migration plan (living document)

**Purpose:** Plan a possible move from the current **Remix (Vite) on Vercel** storefront to **Shopify’s official Hydrogen stack on Oxygen**, **without** compromising today’s production path on Vercel if the migration fails or stalls.

**Principles**

1. **`mavala-hydrogen` on `main` (or your default branch)** stays the **source of truth** for what ships on Vercel until a deliberate cutover.
2. **No requirement** to change this repo’s application code **for planning**; migration work happens in a **separate clone/fork/branch/repo** connected to Oxygen (see [Git and repository strategy](#git-and-repository-strategy)).
3. This file is a **living document**: every working session should **append** to the [Revision log](#revision-log) and **update** checklists / decisions / blockers—not replace history silently.

---

## Current state (context for any reader)

| Area | Today |
|------|--------|
| Framework | Remix + React + TypeScript + Vite (`@remix-run/*`), **not** `@shopify/hydrogen` npm package |
| Hosting | Vercel (e.g. `mavala-hydrogen.vercel.app`; later `mavala.ca`) |
| Shopify APIs | Storefront API (Headless), Admin (client credentials), Customer Account API (OAuth) |
| Cart / checkout | Storefront Cart → hosted Shopify `checkoutUrl` |
| Auth | Customer Account API; callback `GET /auth/customer/callback`; `PUBLIC_APP_URL` must match registered redirect + JS origin |
| Deep reference | [SHOPIFY-INTEGRATION.md](./SHOPIFY-INTEGRATION.md), [FUTURE-VERCEL-TO-HYDROGEN-MIGRATION.md](./FUTURE-VERCEL-TO-HYDROGEN-MIGRATION.md) |

---

## Target state (if migration completes)

| Area | Target |
|------|--------|
| Framework | Official **Hydrogen** patterns + packages as required by current Shopify docs / Oxygen |
| Hosting | **Oxygen** (deployments from GitHub or manual upload per Shopify UI) |
| Store connection | Hydrogen storefront in **Sales channels → Hydrogen**; ensure products/publications align with that channel |
| Env / OAuth | Same conceptual secrets; **`PUBLIC_APP_URL` (or Hydrogen equivalent)** must match **Oxygen** hostname until custom domain; add **additional** OAuth redirect URLs during parallel run—do **not** remove Vercel URLs until cutover |

---

## Shopify Admin: “Create storefront” and deployment options

From **Sales channels → Hydrogen → Create storefront**:

- **“Set up GitHub continuous deployment now”** — Connects a repo so pushes deploy to **Oxygen**. Best when the **connected repo** is the one you intend to be the Hydrogen app (often **not** the same default branch as Vercel production until you’re ready).
- **“Set up CI/CD or manual deployments later”** — Lets you **create the Hydrogen storefront record** without binding GitHub immediately. You can connect Git later or use whatever manual flow Shopify documents at that time.

**Effect on Vercel:** Creating a Hydrogen storefront or connecting GitHub **does not** automatically disable Vercel or remove Headless tokens. Risk appears at **cutover** (DNS, OAuth URLs only pointing to Oxygen, removing old deployments).

---

## Git and repository strategy

### Do you need a **new** Git repo?

**No, not strictly.** You have three common patterns:

| Approach | Pros | Cons |
|----------|------|------|
| **A. New remote / new GitHub repo** (copy or fork `mavala-hydrogen`) | Clearest separation; Oxygen webhooks only touch migration repo; **zero** risk to original repo settings | Two repos to keep in sync manually or via cherry-pick until cutover |
| **B. Same repo, long-lived branch** (e.g. `oxygen-hydrogen`) | Single history; easy to compare `main` vs branch | Easy to misconfigure GitHub → Oxygen if it tracks `main` by mistake; merge pressure |
| **C. Same repo, `main` + feature branches** | Standard Git flow | Same misconfiguration risk as B if Oxygen deploys `main` too early |

**Recommendation for your stated goal (“don’t change code here; need Vercel if migration fails”):**

- **Preferred:** **New GitHub repository** (or **fork**) created from a **snapshot** of `mavala-hydrogen`, used **only** for Hydrogen/Oxygen work until production cutover. Keep the **original** repo as the **Vercel** deployment source indefinitely until you explicitly switch.
- **Alternative:** Same repo, branch **`oxygen-migration`**, and in Shopify/Oxygen settings ensure deployments track **only that branch**—never `main` until cutover.

### Should you “copy files to a different folder” locally?

- **Yes, if** you use a **new repo**: clone empty repo (or `git clone` fork) and copy tree, or `git remote add` and push branch—your choice.
- **No need for a second folder** if you use **only a branch** in the same clone—but then discipline on Oxygen’s tracked branch is critical.

### “Start fresh” vs “incremental port”

- **Start fresh** from Shopify’s current Hydrogen template in the **migration repo**, then **port routes/features** one by one from `mavala-hydrogen` (often faster to get Oxygen greenfield, slower to reach feature parity).
- **Incremental** refactor of existing Remix app toward Hydrogen APIs in the **migration repo** (heavier upfront, fewer “two apps” mental models).

**Decision (fill in):**

- [x] Chosen strategy: **separate sibling folder + new Git history** — not a GitHub “fork” button (that would still tie to upstream PR flow); a **local clone → delete `.git` → `git init`** so Oxygen can use a **clean remote** without touching the Vercel repo’s remotes or `main`.
- [ ] Template approach: *TBD — fresh Hydrogen template vs incremental port in `mavala-hydrogen-oxygen`*

---

## Oxygen workspace (local) — created 2026-04-04

**Vercel / production repo (unchanged):**

- Path: `Mavala_Project/mavala-hydrogen/`
- Same `origin`, same deployments — **no application code was modified** for this setup; only this doc was updated.

**Oxygen-only repo (new):**

- Path: `Mavala_Project/mavala-hydrogen-oxygen/`
- **New** `.git` history: initial commit is a snapshot of tracked files from `mavala-hydrogen` at clone time; **no** `origin` remote yet (you add GitHub when ready).
- **Removed** from working tree setup: previous clone’s `.git` (so it is **not** the same repo as Vercel), **`.vercel`** folder (Vercel project link is irrelevant on Oxygen).
- **Added:** `OXYGEN-REPOSITORY.md` (root) — quick rules + `git remote add` / `git push` instructions.
- **`.gitignore`:** `.claude/` ignored; accidental commit of `.claude/settings.local.json` was removed in a follow-up commit in **this** folder only.

**GitHub (you must do manually — `gh` CLI not available in this environment):**

1. Create an **empty** repo on GitHub, e.g. `mavala-hydrogen-oxygen`.
2. From `mavala-hydrogen-oxygen/`:

```bash
git remote add origin https://github.com/YOUR_ORG/mavala-hydrogen-oxygen.git
git push -u origin main
```

3. In **Shopify Admin → Hydrogen → Connect GitHub**, select **that** repository and ensure the deployment branch is **`main`** (or a dedicated branch you create later — never the Vercel repo until intentional).

**Syncing planning docs:** After editing this file under `mavala-hydrogen/docs/`, copy to the oxygen repo if you want both copies aligned:

`copy mavala-hydrogen\docs\HYDROGEN-OXYGEN-MIGRATION.md mavala-hydrogen-oxygen\docs\`

---

## Phased execution plan (fill in dates & owners)

### Phase 0 — Preconditions (no customer impact)

- [ ] Read [SHOPIFY-INTEGRATION.md](./SHOPIFY-INTEGRATION.md) auth + env sections; list every `process.env` used in server code.
- [ ] In Shopify Admin, **Hydrogen** sales channel: create storefront (name: _______________).
- [ ] Choose **“Set up CI/CD or manual deployments later”** **or** connect GitHub to **migration repo/branch only**.
- [ ] Document **Oxygen preview URL** once first deployment exists: `___________________________`

### Phase 1 — Parity baseline (staging only)

- [ ] Storefront: home, collection/product routes, cart, checkout redirect smoke test on Oxygen.
- [ ] Customer Account OAuth: add **second** redirect URL + JS origin for Oxygen preview; keep Vercel URLs.
- [ ] Match **Storefront API version**, tokens, and scopes to Headless channel requirements.
- [ ] List **routes not yet ported** (e.g. `/color`, `/join`, `/api/chat`, diagnosis, blog): attach to Phase 2+.

### Phase 2 — Feature port (iterative)

Use a table:

| Feature / route | Source file(s) in Remix app | Status | Notes |
|-----------------|------------------------------|--------|--------|
| *example: Chat* | `app/routes/api.chat.tsx` | not started | |
| | | | |

### Phase 3 — Production readiness

- [ ] **Performance** (TTFB, edge regions if applicable).
- [ ] **SEO:** canonical base URL = final `PUBLIC_APP_URL`; sitemap/robots if adopted.
- [ ] **Security:** secrets only server-side; no token leak in client bundles.
- [ ] **Runbook:** rollback = repoint DNS + OAuth back to Vercel.

### Phase 4 — Cutover (explicit go/no-go)

- [ ] **DNS:** `mavala.ca` → Oxygen (or Shopify’s documented pattern).
- [ ] **Shopify Customer Account API:** redirect + origin → **only** production storefront URL (post-verify).
- [ ] **Vercel:** keep deployment as **warm standby** or scale to zero per policy.
- [ ] **Communication:** internal + any stakeholder note.

---

## Environment variables parity checklist

Copy from [`.env.example`](../.env.example) and mark each as **required on Oxygen**, **Vercel only**, or **both** during parallel run:

| Variable | Vercel prod | Oxygen staging | Oxygen prod | Notes |
|----------|-------------|----------------|-------------|--------|
| `PUBLIC_APP_URL` | ✓ | ✓ (preview URL) | ✓ | Must match OAuth registration |
| `PUBLIC_STORE_DOMAIN` | ✓ | ✓ | ✓ | Often `.myshopify.com` until primary domain verified |
| Storefront tokens | ✓ | ✓ | ✓ | |
| Customer Account client id/secret | ✓ | ✓ | ✓ | |
| `SESSION_SECRET` | ✓ | ✓ | ✓ | Use distinct values per env if desired |
| OpenAI / Supabase (chat) | ✓ | ? | ? | |

---

## Risks and mitigations

| Risk | Mitigation |
|------|------------|
| Oxygen deploy tracks wrong branch | Use **dedicated repo** or **named branch**; verify in Shopify UI |
| OAuth breaks during experiment | **Add** URLs, never **replace** until cutover |
| Product not visible on Hydrogen channel | Publications / sales channel assignment in Admin |
| Long migration | Keep Vercel **production**; use Oxygen **only** for staging until parity |

---

## Revision log (append only)

| Date (UTC) | Author / session | Change summary |
|------------|------------------|----------------|
| 2026-04-04 | Initial | Created living doc scaffold, repo strategy, phases, continuation prompt appendix |
| 2026-04-04 | Cursor | Created sibling `mavala-hydrogen-oxygen/` with new `git init` + 2 commits; added `OXYGEN-REPOSITORY.md`; untracked `.claude`; documented GitHub push + Shopify connect; **no code changes** in `mavala-hydrogen/` except this doc |

---

## Appendix A — Link to related docs

- [SHOPIFY-INTEGRATION.md](./SHOPIFY-INTEGRATION.md)
- [FUTURE-VERCEL-TO-HYDROGEN-MIGRATION.md](./FUTURE-VERCEL-TO-HYDROGEN-MIGRATION.md)

---

## Appendix B — Continuation prompt for Cursor (copy everything below the line into a new chat)

---

**CURSOR TASK — Update `docs/HYDROGEN-OXYGEN-MIGRATION.md` (living document)**

**Context**

- Monorepo path: `mavala-hydrogen/` (Remix + Vite storefront on Vercel; **not** official `@shopify/hydrogen` today).
- Production must remain safe on **Vercel** until explicit cutover. Migration to **Hydrogen + Oxygen** is **optional** and may use **“Set up CI/CD or manual deployments later”** in Shopify Admin or GitHub → Oxygen on a **separate repo or branch**.
- Single source of planning truth: **`mavala-hydrogen/docs/HYDROGEN-OXYGEN-MIGRATION.md`**. Do **not** delete prior revision-log rows; **append** new rows. Update checkboxes, tables, and “Decision” sections as facts change.

**Your job this session**

1. Open and read **`mavala-hydrogen/docs/HYDROGEN-OXYGEN-MIGRATION.md`** end-to-end.
2. Read **`mavala-hydrogen/docs/SHOPIFY-INTEGRATION.md`** for technical constraints (OAuth, env vars, cart).
3. If the user gave new facts (e.g. chosen repo strategy, Oxygen URL, branch name, blockers), **merge** them into the appropriate sections:
   - [Git and repository strategy](#git-and-repository-strategy) — **Decision** checkboxes and narrative.
   - [Phased execution plan](#phased-execution-plan) — checkboxes and dates.
   - [Environment variables parity checklist](#environment-variables-parity-checklist).
   - [Feature port table](#phase-2--feature-port-iterative) — add rows for routes/components from `app/` as needed.
4. **Append** one row to **[Revision log](#revision-log)** with today’s date (use user_info “Today’s date” if available), short summary of edits, and “session” as the editor.
5. If the user asks for a **risk review** or **go/no-go**, add a short subsection under **Risks** or Phase 4 with dated notes—do not remove old notes.
6. **Do not** modify application code (`app/`, `scripts/` business logic, etc.) **unless** the user explicitly asks for implementation in the same message. This task is **documentation + plan maintenance** only.

**Style**

- Prefer tables and checklists. Be explicit about **Vercel vs Oxygen** and **OAuth URL** implications.
- When unsure, add a **“Open questions”** bullet list at the bottom of the doc (dated) instead of guessing.

**Deliverable**

- Updated **`HYDROGEN-OXYGEN-MIGRATION.md`** with revision log entry and any filled decisions.

---

*End of continuation prompt*
