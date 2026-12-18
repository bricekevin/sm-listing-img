# Lessons

## 2026-12-15 — one failed sweep was read as a standing outage
- **cue**: a live probe of a hosted service (CDN, API) returns errors that would change the plan or be filed as a bug
- **lesson**: before writing the conclusion down, repeat the probe a few minutes later and search the vendor's issue tracker for a maintainer statement about that error
- **component**: a pack skill on external-service checks
- **evidence**: 30 of 339 jsDelivr URLs failed a HEAD sweep with a 50 MB package error; README and a finding were written on it; review pointed to jsdelivr/jsdelivr#18544 (50 MB is for listings only) and a second sweep got 338 of 338 at 200 (PR 2)
- **confidence**: medium, the cause of the transient 403s is unknown

## 2026-12-18 — a render pipeline read a sibling repo checkout parked on an old branch
- **cue**: a build script reads inputs (screens, assets, fixtures) from another repo's local checkout by a hardcoded `~/GIT/<repo>/...` path, and the ask is "re-render after release X"
- **lesson**: before building, compare each input file's blob id in that checkout (`git -C <repo> hash-object <file>`) with origin/main's (`git -C <repo> ls-tree origin/main <path>`), never sizes alone; if any differ, export main's copy with `git archive origin/main <path>` to a scratch dir and point the build at it, never check out or pull in that checkout
- **component**: this repo's README (FBA rebuild section) and theClaw `marketing/fba/README.md`
- **evidence**: Crypto_Coin_TickerUS_Stock was checked out on `docs/price-ticker-setup-card` with July previews (`btc.png` 10123 B, pre-1.0.7 layout); origin/main had the 1.0.7 renders (9943 B); the build used an archive via `FBA_TICKER_PREVIEWS` (theClaw `39d1e94`)
- **confidence**: medium, the stale input was caught before a build ran, so the wrong output was not observed
