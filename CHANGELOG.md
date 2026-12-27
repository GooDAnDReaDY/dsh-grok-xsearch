## 0.3.41 (2026-12-27)

### Compatibility
- DSH `0.4.0-rc.1`: `engines.dsh` and DSH `@deepseek-ai/dsh-*` peer ranges extended with `>=0.4.0-rc.1 <0.5.0-0` while preserving 0.2/0.3 support (#116).
- Verified DSH 0.4 runtime/UI contracts and added semver regression coverage.

## 0.3.40 (2026-12-24)

### Added
- Vendored internal dsh-plugin-kit 0.2.0 into lib/kit/ (no runtime package dependency).
- Standard files and scripts/dsh-plugin-check.mjs; npm run check:self.

## 0.3.39 (2026-12-19)

- Hygiene (#110): replaced the remaining silent void-catch in lib/client.js with a debug log.

## 0.3.38 (2026-12-14)

- Fix: подавленные ошибки в `xsearch.js`/`updater.js` больше не глотаются через `void err` — добавлен `lib/best-effort.js` с `noteSuppressed(label, err)` (debug-лог).
- Test: `test/suppressions.test.mjs` запрещает `void err` и пустые catch в `lib`.

# Changelog
## 0.3.36 (2026-12-12)

- Fix:  теперь покрывает предрелизы 0.3 явно (`>=0.2.1-rc.2 <0.4.0-0 || >=0.3.0-alpha.1 <0.4.0-0`). Прежний диапазон не включал `0.3.0-rc.1` по правилам semver для prerelease, из-за чего загрузчик dsh 0.3.0-rc.1 отсекал бандл.

## 0.3.35

- Security: `resolvePending()` без `state` больше не берёт последнюю pending-строку и не угадывает запись — CSRF-защита OAuth-флоу теперь держится на самом хранилище, а не на вызывающем коде (Fixes: #104).

## 0.3.34

- **Fix (Runtime / Search & Cache Lifecycle)**: Fixed `runXSearch()` dropping `extract_tables` when calling `buildXSearchPayload()`; fixed HTTP `401` token-refresh auto-recovery aborting without retrying when `retries` is `0`; preserved flushed disk cache across full LIFO/FIFO plugin effect disposal (`clearXSearchCache({ removeDisk: false })` on stop vs. full disk removal on `/logout` and `/cache/clear`); honored per-session `pkce.redirectUri` in `exchangeCode()` (#100).
- **Fix (UI / Validation / Route Guard)**: Fixed `numInput` resetting `retries = 0` to `2` and added `[min, max]` clamping on both client and server (`timeoutSeconds` `5–900`, `retries` `0–10`, `cacheTtlSeconds` `10–86400`); checked `res.ok` on initial `GET /dsh-grok-xsearch/config` load; added `aria-expanded` to collapsible `PluginCard` header; removed stale `'0.3.23'` version fallback, unlocalized badge literals, misleading `'xai-...'` placeholder on `grokClientId`, and unused `SKEW_MS` constant; rejected cross-site `GET` requests on `/api/dsh-grok-xsearch/update` (#101).
- **Docs (Prerequisites & Multi-Language Parity)**: Added **Prerequisites** section to `README.md`, `README.zh.md`, and `README.ru.md` clarifying the **SuperGrok** / **xAI API credits** requirement (vs. X Premium) and `grokClientId` / `redirectUri` setup; brought all three READMEs to full 6-tool, 10-setting, 7-route parity without chronological version dumps; added Route Policy and Publication Boundary tables to `docs/design/DESIGN.md` (#102).

## 0.3.33

- **Fix (Credentials / Windows & DSH 0.2.2 Compatibility)**: Fixed `credentialRef()` in `lib/token-manager.js` to return a plain `CredentialRef` string (`GROK_XSEARCH_OAUTH_1`) matching `@deepseek-ai/dsh-credentials` contract instead of an object `{ type: 'oauth', id }`, resolving synchronous `TypeError: name.toUpperCase is not a function` crashes on Windows 11 / DSH Desktop `0.2.2-alpha.3` and silent lookup misses on POSIX across `loadBlob()`, `saveBlob()`, and `clearBlob()`; guarded `loadBlob()` with `try/catch` against synchronous provider exceptions (#98, external GitHub #1).
- **Chore (Compatibility)**: Widened `@deepseek-ai/dsh-*` `peerDependencies` ranges in `package.json` to `^0.1.7-rc.2 || ^0.2.0-rc.1 || ^0.2.2-alpha.1` so DSH Desktop `0.2.2-alpha.3` and `0.2.2-rc.*` satisfy semver cleanly (#98).

## 0.3.32

- **Docs (Project Documentation & Deployment Standard)**: Restored canonical `index.md` (project map, module roles, entrypoints, companion tools, and test matrix), restored `AGENTS.md` per `PROJECT-AGENTS-TEMPLATE.md`, created executable canonical `deploy.sh` with 4-place identity verification and `--install` mode, updated `.gitignore` and `.gitattributes` to keep developer tooling safely contained in Gitea repository while using `export-ignore` and sanitized mirror publish scripts to prevent leakage to public npm and GitHub mirrors, and removed non-packaged `docs/design/DESIGN.md` references from public README files (#95).
- **Fix (Runtime / Cache Lifecycle & Preflight Compliance)**: Connected `flushDiskCache()` to plugin lifecycle disposal (`ctx.effect` cleanup return and `ctx.on('dispose')`) ensuring pending debounced cache timer entries persist to disk upon plugin stop or reload; pruned unused dead export `DISK_CACHE_PATH` from `lib/xsearch.js`; eliminated empty catches in `scheduleSaveDiskCache` and `clearBlob` to satisfy strict DSH plugin preflight; added unit test suite `test/lifecycle-cache-flush.test.mjs` verifying cache persistence and zero dead exports (#96).

## 0.3.31

- **Fix (Test / Cache Isolation)**: Implemented dynamic `getDiskCachePath()` and isolated temporary directory allocation (`mkdtempSync`) in tests; ensured `flushDiskCache()` awaits active write promises to eliminate parallel test race conditions (#92).
- **Security (Dependencies / Lockfile)**: Updated `package-lock.json` via `npm audit fix` upgrading `zod` (4.6.5 -> 4.6.7) and `fast-uri` (3.1.8 -> 3.1.9) to eliminate high and moderate severity transitive advisories in local builds (#93).

## 0.3.30

- **Fix (Security / Guard & Token Leakage Protection)**: Enforced strict core `ctx.connection.requestRejection(req)` authentication gating across all settings routes (`/config`, `/cache/clear`, `/oauth/start`, `/oauth/callback`, `/oauth/complete`, `/logout`); fail-closed validation of unknown `remoteAddress`; restricted `baseUrl` to official xAI endpoints (`api.x.ai`) and loopback, preventing SSRF and Grok access token leakage to untrusted hosts in `listModelsForSettings` and `runXSearch`; rejected untrusted `baseUrl` in `PUT /config` with HTTP 400 validation error (#90).

## 0.3.29

- **Fix (Security / HTTP Validation)**: Added trusted address and LAN validation (`isTrustedAddress`, `isTrustedHostOrHostname`) to `isTrustedSettingsRequest`; prevented requests with empty headers from remote addresses from being trusted; rejected requests where `Origin.host === Host` on arbitrary external domains (#88).

## 0.3.28

- **Fix (UI / Design Tokens)**: Replaced non-canonical tokens (`--dsw-alias-state-error-bg`, `--dsw-alias-state-success-bg`, `--dsw-alias-state-warn-bg`) in `lib/client.js` with canonical `color-mix()` compositions based on standard DSH core tokens (`--dsw-alias-state-*-primary` and `--dsw-alias-brand-primary-invert`); added strict guard test validating 100% adherence to canonical 107 DSH tokens (#86).

## 0.3.27

- **Fix (Desktop / Security Headers)**: In `isTrustedSettingsRequest`, restrict strict host matching only to web `http:`/`https:` referer schemes, allowing internal Electron application schemes (such as `dsh-app://app/` in DSH Desktop) on loopback remote addresses without falsely returning HTTP 403 on `/config`, `/logout`, and `/oauth/complete` (#83).

## 0.3.26

- **Fix (Runtime / Token Refresh)**: Updated getAccessToken in tool synchronization closure to propagate force refresh parameter into accessToken handler, enabling correct execution of tool-level onUnauthorized fallback hooks (#76).
- **Chore (Cleanup)**: Removed unused credentialRef, parseBlob, and serializeBlob imports, and deleted redundant plainVolatile helper in lib/index.js (#75).

## 0.3.25

- **Fix (UI / CSS Tokens)**: Replaced non-canonical tokens (--dsw-color-brand-*, --dsw-color-error-*, --dsw-color-success-*, --dsw-color-warning-*) with standard DeepSeek Harness design tokens (--dsw-alias-brand-primary, --dsw-alias-state-error-*, --dsw-alias-state-success-*, --dsw-alias-state-warn-*); fixed broken multi-line var() syntax for secondary and primary labels (#78).
- **Fix (UI / Snapshot Sync)**: Corrected ConfigForm reactive snapshot reader in client.js to safely read snap.value when snap.status !== 'unavailable' matching DSH snapshot contract instead of non-existent snap.values property (#79).

## 0.3.24

### Fixed
- **OAuth token manager imports (#73)**: Explicitly imported `saveBlob` and `clearBlob` in `lib/index.js` from `./token-manager.js`, resolving a critical `ReferenceError: saveBlob is not defined` during OAuth callback/completion and logout.
- **Robust payload handling on OAuth complete (#74)**: Guarded JSON body parsing in `/oauth/complete` against `null` and non-object inputs (`payload = payload && typeof payload === 'object' ? payload : {}`), preventing unhandled `TypeError` exceptions and hung client connections.
- **Fail-closed origin shielding for OAuth endpoints (#77)**: Guarded `/oauth/start` and `/oauth/callback` routes with `isTrustedSettingsRequest(req)` to prevent cross-site initiation and unauthorized OAuth credential linking.

## 0.3.23

### Fixed
- **Prevent DataCloneError on DSH 0.2.0-rc.2 boot** (#68). Eliminated `structuredClone` in `lib/index.js` when resolving the entry config. Live `Volatile` boxes containing function accessors (`() => current`) are now unwrapped to plain values via `plainConfig()` before Schema evaluation, ensuring safe plugin boot and reactive tool re-synchronization on configuration changes.

## 0.3.22

### Fixed
- **Peer gate on DSH 0.2.0-rc.1** (#58): the bundle was skipped at profile startup because its `peerDependencies` excluded the running version.
- **Settings card served no form**: `NS` was the package name rather than the profile entry id, `Config` declared no `.volatile()` field, and `getConfig` handed out `Volatile` boxes. Both 0.1.7-rc.2 and 0.2.0 now serve and read the form.
- **A saved setting never took effect**: the host applied changes through `settings.register` and `scope.watch`, neither of which exists in either release. Changes are applied on `loader/volatile-update` now.
- **`settings.plugin.item` registration removed**: retired before DSH 0.1.7-rc.2, so it only registered the card a second time on a seat that no longer exists.

## 0.3.21

### Fixed
- **Peer gate on DSH 0.2.0-rc.1** (#58): the bundle was skipped at profile startup because its `peerDependencies` excluded the running version.
- **Settings card served no form**: `NS` was the package name rather than the profile entry id, `Config` declared no `.volatile()` field, and `getConfig` handed out `Volatile` boxes. Both 0.1.7-rc.2 and 0.2.0 now serve and read the form.
- **A saved setting never took effect**: the host applied changes through `settings.register` and `scope.watch`, neither of which exists in either release. Changes are applied on `loader/volatile-update` now.
- **`settings.plugin.item` registration removed**: retired before DSH 0.1.7-rc.2, so it only registered the card a second time on a seat that no longer exists.

## 0.3.20

### Fixed
- **Peer gate on DSH 0.2.0-rc.1** (#58): DSH skips a profile bundle whose `peerDependencies` exclude the running version, so this plugin was absent from the profile with no error in the UI. Every `@deepseek-ai/dsh-*` peer now names both the 0.1.7-rc.2 and 0.2.0-rc.1 lines, because semver does not admit a prerelease of the next minor into a range that does not name it.

Notable changes to `@goodandready/dsh-grok-xsearch`.

## 0.3.19

### Security
- **Fail-closed route security & protected GET config** (#42). Enforced fail-closed origin, `Sec-Fetch-Site` and loopback host verification in `isTrustedSettingsRequest()`. Moved trust checks to protect both GET and PUT on `/dsh-grok-xsearch/config`, shielding account credentials and status against cross-site callers.
- **Search cache account isolation & restricted disk file mode** (#66). Scoped search cache keys by SHA-256 account fingerprint derived from `accessToken` or explicit `account_fingerprint`, completely preventing cross-account result leakage. Scoped disk cache to `DSH_PROFILE`, enforced `0600` file mode on atomic writes, and hooked `clearXSearchCache()` into tools disposer and `/logout`.

### Fixed
- **Settings fallback without settingsApi** (#25). Decoupled `settings` from hard-required service inject list and removed 503 error on `PUT /dsh-grok-xsearch/config`. When running on DSH 0.1.7 without a separate settings service, config updates now gracefully apply in-memory and trigger `syncTools()`.

## 0.3.18

### Performance
- **Debounced atomic async disk cache persistence** (#59). Replaced synchronous `writeFileSync` in `lib/xsearch.js` with debounced atomic asynchronous writes (`.tmp` + `rename`), preventing Node.js event loop blocking during search execution and avoiding JSON corruption on sudden shutdown.

### Fixed
- **Reactive tool registration on configuration change** (#60). Added `syncTools()` call to `scope.watch` in `lib/index.js`, ensuring agent tools are immediately unregistered when disabled in settings and reconfigured when timeouts or parameters change.
- **Fallback version alignment** (#62). Updated obsolete version fallbacks in `lib/xsearch.js` and `lib/client.js` to match current release.

### Refactored
- **Client code size reduction** (#61). Compacted repetitive CSS and helper markup in `lib/client.js`, reducing file length from 610 to 577 lines (< 580) to comply with DSH authoring guidelines.

## 0.3.17

### Fixed
- Settings no longer wait on the removed settingsScope service. The client uses configForms (#63).

## 0.3.16

### Fixed
- **The plugin page shows the configure control again** (#55). DSH core
  0.1.6-alpha.2 renders a plugin's settings on its own page only for rows seated
  in `plugins.item`, so a `plugins.row.config`-only seat left the settings
  unreachable. The card is now registered into `plugins.item` with
  `id: 'dsh-grok-xsearch'` (the row id from `cordis.patch.yml`), `order: 60` and a
  static `label`, and it is view-aware: `view: 'summary'` renders the one-line
  state, `view: 'page'` the open form without our card header (class `gx-page`).
  The `plugins.row.config` and legacy `settings.plugin.item` seats stay registered;
  `settings.section` remains absent.

## 0.3.15

### Fixed
- **Settings reachable again**: the card registered into `settings.plugin.item`, a
  slot the current DSH core (0.1.6-alpha.2) no longer renders, so the plugin's
  settings were unreachable. The surface now registers into the Plugins page row
  seat `plugins.row.config`, keyed `@goodandready/dsh-grok-xsearch#dsh-grok-xsearch`
  (`rowConfigKey(package, rowId)`): the plugin's row gains a configure control whose
  page is the settings form (`view: 'page'`, open and without our card header — the
  host page draws the title, icon, crumb and padding) plus a one-line state for
  `view: 'summary'`. The legacy seat stays registered as a fallback for older cores,
  and no `settings.section` duplicate is created (the rule from #51 is preserved).

### Changed
- The placement-failure diagnostic now names the row seat, and the matching test
  asserts it.

### Added
- This changelog.