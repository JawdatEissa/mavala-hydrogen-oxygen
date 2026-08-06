# Oxygen Preview deploy workflow (`shopify hydrogen deploy`)

**Repo:** `mavala-hydrogen-oxygen` (repo root for all commands).

**Goal:** Get `shopify hydrogen deploy` to **Preview** to succeed. If it fails, diagnose from terminal output and code, fix, and repeat until deploy works.

---

## 0. Mandatory workflow for agents (and humans doing parity work)

**Shopify Admin only shows what has been deployed.** Local edits or Git pushes alone do **not** update **Sales channels → Hydrogen → Preview** until a deploy completes.

After **any substantive storefront change** (routes, components, CSP, trim script, etc.):

1. Run **`npm run build`** and fix failures.
2. **Commit** with a message that reflects the work (Admin displays the latest deployment’s commit subject).
3. Run **`npm run deploy:preview`** from the repo root (keep `--build-command "npm run build"` so trimming always runs).

Skipping step 3 is why Preview can still show an older commit (e.g. a docs-only message) while the working tree has newer UI fixes.

**Automation:** The CLI does not auto-deploy on file save. For push-to-deploy without manual CLI, connect **GitHub → Oxygen** in Admin or add CI that runs `shopify hydrogen deploy` on the target branch.

**Doc index:** [docs/README.md](./README.md).

---

## 1. Run deploy

From the repo root:

```bash
npm run deploy:preview
```

Equivalent:

```bash
npx shopify hydrogen deploy --path . --preview --build-command "npm run build"
```

- If **git is dirty**, either **commit** your changes or pass **`--force`** only when you **intentionally** deploy uncommitted work (know the tradeoff).

---

## 2. On failure: read the real error

- Read the **full terminal output above** the red error summary — the root cause is usually there.
- **Do not assume `h2_deploy_log.json` exists.** The Shopify CLI typically writes it when **`CI=true`** **and** deploy **succeeds**. For many **failed local runs**, that file is **absent**.

---

## 3. Optional: JSON log for CI / support (PowerShell on Windows)

If you need structured output:

```powershell
$env:CI = 'true'
npx shopify hydrogen deploy --path . --preview --build-command "npm run build" --json-output
```

Only rely on **`h2_deploy_log.json`** after the CLI reports **success**.

On Unix shells:

```bash
CI=true npx shopify hydrogen deploy --path . --preview --build-command "npm run build" --json-output
```

---

## 4. Common causes (checklist)

| Issue | What to do |
|--------|------------|
| **Dirty git** | Commit, or `--force` if deliberate. |
| **Huge `dist/client` upload** | After `npm run build`, check file count / size under `dist/client`. This project runs **`scripts/trim-oxygen-client-assets.mjs`** as part of **`npm run build`** to drop bulky folders — keep deploy using **`--build-command "npm run build"`** so trimming always runs. |
| **Network / OneDrive / timeouts** | Errors like “user aborted a request” — retry, avoid syncing `dist/` or `node_modules` over flaky paths if possible. |
| **Build failures** | Fix `npm run build` locally first; deploy runs the same build command. |

---

## 5. Loop until green

1. Change code or config.
2. **`npm run build`** (verify locally).
3. **Commit** (unless using `--force` on purpose).
4. **`npm run deploy:preview`** again.
5. Repeat until success; **record the final Preview URL** from the CLI success box.

---

## Related docs

- [README.md](./README.md) — full documentation map + deploy policy summary.
- [PARITY-SESSION-3-LAYOUT-DEPLOY-DOCS.md](./PARITY-SESSION-3-LAYOUT-DEPLOY-DOCS.md) — header padding, bestseller gaps, deploy expectations.
- [PARITY-SESSION-REPORT-OXYGEN-4338497.md](./PARITY-SESSION-REPORT-OXYGEN-4338497.md) — example of a successful Preview deploy and parity context.
- [REMIX-HYDROGEN-PARITY-INVENTORY.md](./REMIX-HYDROGEN-PARITY-INVENTORY.md) — trim script and `public/` notes tied to deploy size.
