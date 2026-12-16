# Lessons

## 2026-12-15 — a documented service limit was not the enforced one
- **cue**: a task sizes, warns or plans against a limit of a hosted service (CDN, API, store) taken from its docs
- **lesson**: ask the live service about your own resource before writing the number down (for jsDelivr: GET `https://data.jsdelivr.com/v1/packages/gh/<user>/<repo>@<ref>`), and sweep real URLs for errors
- **component**: a pack skill on external-service checks
- **evidence**: jsDelivr's README says 150 MB; the data API answered 403 "limit of 50 MB" for this repo, and 30 of 339 URLs failed a HEAD sweep (plan stage, qmxozbqt592fd1b)
- **confidence**: high for this repo, both answers observed the same day
