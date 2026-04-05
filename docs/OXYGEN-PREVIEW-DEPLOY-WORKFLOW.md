# Oxygen Preview deploy workflow (`shopify hydrogen deploy`)

**Repo:** `mavala-hydrogen-oxygen` (repo root for all commands).

**Goal:** Get `shopify hydrogen deploy` to **Preview** to succeed. If it fails, diagnose from terminal output and code, fix, and repeat until deploy works.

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

- [PARITY-SESSION-REPORT-OXYGEN-4338497.md](./PARITY-SESSION-REPORT-OXYGEN-4338497.md) — example of a successful Preview deploy and parity context.
- [REMIX-HYDROGEN-PARITY-INVENTORY.md](./REMIX-HYDROGEN-PARITY-INVENTORY.md) — trim script and `public/` notes tied to deploy size.
