# Lessons

## 2026-12-15 — one failed sweep was read as a standing outage
- **cue**: a live probe of a hosted service (CDN, API) returns errors that would change the plan or be filed as a bug
- **lesson**: before writing the conclusion down, repeat the probe a few minutes later and search the vendor's issue tracker for a maintainer statement about that error
- **component**: a pack skill on external-service checks
- **evidence**: 30 of 339 jsDelivr URLs failed a HEAD sweep with a 50 MB package error; README and a finding were written on it; review pointed to jsdelivr/jsdelivr#18544 (50 MB is for listings only) and a second sweep got 338 of 338 at 200 (PR 2)
- **confidence**: medium, the cause of the transient 403s is unknown
