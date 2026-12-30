# sm-listing-img: listing images and feeds

Public image host and feed archive for the Social Meter, codeMeter, Sports Meter and
Stock & Crypto Price Display listings on Amazon (FBM flat files and FBA) and the
WooCommerce store. Images are served straight from this repo; nothing here is built.

## URLs

| What | URL pattern |
|---|---|
| Any file (jsDelivr CDN, used in every feed) | `https://cdn.jsdelivr.net/gh/bricekevin/sm-listing-img@main/<path>` e.g. `.../@main/youtube/main.jpg` |
| FBA review page (GitHub Pages) | https://bricekevin.github.io/sm-listing-img/fba/ |
| Any file on Pages | `https://bricekevin.github.io/sm-listing-img/<path>` |

### Rule: a replaced image gets a new filename

`@main` is a branch URL, and jsDelivr caches branch URLs (hours to days), as do Amazon
and WooCommerce once they fetch an image. Overwriting `youtube/main.jpg` in place does
**not** reliably change what a listing shows. When an image changes:

1. Commit it under a **new filename** (e.g. `main-v2.jpg`, `02-hero-v3.jpg`).
2. Point the feed / listing at the new name and re-upload it.
3. Leave the old file in place until no live listing uses it.

(The FBA v2 refresh on 2026-10-17 overwrote some files in place, e.g.
`fba/*/01-main.jpg`; those uploads were made by hand, so check the live listing if one
looks stale.)

## Size limit and headroom

As of 2026-12-28 the tracked files are **139.9 MB**, **10.1 MB** under the documented
150 MB (the 2026-12-28 cleanup removed 24 superseded FBA slides, 8.7 MB; before it the repo was 148.6 MB).
The new-filename rule means the repo only grows: a full FBA gallery refresh
(about 330 KB a slide) costs about 2.7 MB per listing, so delete superseded slides (see
"Cleanup rule") as part of each refresh.

### Cleanup rule

A slide may be deleted when it is not on `fba/index.html` and is not the generation
directly before the current one in its slot. FBA slides are uploaded to Amazon by hand
(Amazon keeps its own copy) and no feed links them, so a repo file is only needed to
re-upload the previous version. Keep one previous generation per slot; delete the rest in
the same PR that adds the refresh.

| Limit | Source | Status |
|---|---|---|
| 150 MB per package, 20 MB per file | [jsDelivr README, Restrictions](https://github.com/jsdelivr/jsdelivr#restrictions) | 10.1 MB left; largest file 8.6 MB |
| 50 MB, file listing API | [data.jsdelivr.com](https://data.jsdelivr.com/v1/packages/gh/bricekevin/sm-listing-img@main) answers 403 for this repo | over; no feed uses the listing |

A jsDelivr maintainer [wrote in 2023](https://github.com/jsdelivr/jsdelivr/issues/18544)
that 150 MB applies to npm and that existing GitHub files are served whatever the repo
size. Their README does not say so, so treat 150 MB as the number to stay under. On
2026-12-15 one sweep got 403 "Package size exceeded the configured limit of 50 MB" on
30 of 338 image URLs; a sweep later the same day got 200 on all of them. The same paths
are also served by GitHub Pages.

The `assets` workflow (`node scripts/check-assets.mjs`) fails when a feed, page or this
README points at a file that is not in the repo, and reports the current size against
the documented limit (a warning, not a failure).

## Folders

### Social Meter per-platform image sets (23 images each)

One folder per platform the Social Meter can show. Every folder holds the same 23 files:

| File | Shot |
|---|---|
| `main.jpg`, `main-zoom.jpg` | Primary (black, USB-C); `-zoom` is the 20% zoomed primary used on WooCommerce |
| `studio-sq.jpg`, `studio-ang.jpg` | Studio shots, square and angled |
| `out1.jpg`, `out2.jpg`, `out3.jpg` | Lifestyle / in-use shots |
| `standard.jpg`, `allday.jpg` | Standard-battery shot, all-day battery callout |
| `<finish>-<power>.jpg` | Finish x power composites: finishes black, glow, gold, orange, rainbow, red, wood; power `usb` (SKU `USBC`), `standard` (`STDB`), `jumbo` (`ADB`) |

**Image order on Amazon** (main_image_url, then other_image_url1..7):
`main` (or the SKU's finish composite), `studio-sq`, `studio-ang`, `out1`, `out2`, `out3`, `standard`, `allday`.
Finish-level SKUs (`sm_individual_create.txt`) use 6: composite, `studio-sq`, `studio-ang`, `out1`-`out3`.

**Image order on WooCommerce** (parent product gallery): `main-zoom`, the 14 finish
composites (usb, then standard, then jumbo), `studio-sq`, `studio-ang`, `out1`-`out3`.
Each variation uses its own composite.

| Folder | Platform | Where it is used |
|---|---|---|
| `youtube/` | YouTube subscribers | Amazon (all SMV feeds), WooCommerce `woo_youtube.csv` |
| `twitch/` | Twitch viewers | Amazon, WooCommerce `woo_batch12.csv` |
| `spotify/` | Spotify followers | Amazon (`sm_spotify_relist.txt`), WooCommerce batch12 |
| `bluesky/` | Bluesky followers | Amazon, WooCommerce batch12 |
| `mastodon/` | Mastodon followers | Amazon, WooCommerce batch12 |
| `github/` | GitHub followers | Amazon, WooCommerce batch12 |
| `npm/` | npm downloads | Amazon, WooCommerce batch12 |
| `dockerhub/` | Docker Hub pulls (SKU `DOCKER`) | Amazon, WooCommerce batch12 |
| `discord/` | Discord members | Amazon, WooCommerce batch12 |
| `steam/` | Steam players | Amazon, WooCommerce batch12 |
| `shopify/` | Shopify store orders | Amazon, WooCommerce batch12 |
| `etsy/` | Etsy shop sales | Amazon, WooCommerce batch12 |
| `reddit/` | Subreddit members | Amazon, WooCommerce batch12 |
| `telegram/` | Telegram | Images only (added 2026-09-12); no feed in this repo |
| `kick/` | Kick | Images only (2026-09-12); no feed in this repo |
| `youtube_live/` | YouTube Live viewers | Images only (2026-09-12); no feed in this repo |
| `roblox/` | Roblox | Images only (2026-09-12); no feed in this repo |
| `lastfm/` | Last.fm | Images only (2026-09-12); no feed in this repo |
| `wikipedia/` | Wikipedia | Images only (2026-09-12); no feed in this repo |
| `discourse/` | Discourse | Images only (2026-09-12); no feed in this repo |
| `minecraft/` | Minecraft | Images only (2026-09-12); no feed in this repo |

The `sm_general*` Amazon listing (multi-platform "Social Meter") has no folder of its
own: its gallery is one composite from each of youtube, twitch, github, discord,
reddit, etsy, steam, bluesky, npm (in that order).

### Other folders

| Folder | Product / channel | Contents and order |
|---|---|---|
| `generic/` | Social Meter, brand-neutral (2026-07-06) | 15 brand-splash finish composites + `main.jpg`. No feed in this repo points at it (`woo_generic.csv` uses the platform folders' images instead). |
| `codemeter-codex/` | codeMeter, OpenAI Codex edition, WooCommerce (2026-09-14) | Same finish composites as a platform folder plus `main-white-<color>-<power>.jpg` white-background primaries, `hero-blue`, `alert`, `blue-alert`, `login`, `pace`, `desk-evening`, `home-office`. Used by `woo_codex.csv`. |
| `codemeter-setup/` | codeMeter setup page on the WooCommerce site (WordPress) | `wordpress.html`: the setup page body, pasted into a WordPress Custom HTML (`wp:html`) block. PNG screens: device screens (`codex_*`, `usage_*`, `wifi_error`, `onboard*`), portal setup screens (`portal_setup_*`), firmware 0.5.0 setup choices (`fw_*`, 2026-10-31). The page loads these from the CDN. |
| `fba/` | Amazon FBA listings, review page on Pages | `index.html` is the review page (titles, bullets, search terms, gallery, video). One subfolder per listing, see below. |
| `feed/` | (private, gitignored) Amazon flat files, Inventory Loader, WooCommerce CSV imports | See Feeds. |

### `fba/` galleries (Amazon FBA, 2026-10-17)

Each listing has 9 slides `01`-`09` (Amazon gallery order) plus `video.mp4`. The current
(v2) set is what `fba/index.html` shows:

| Subfolder | Listing | Current gallery (01 to 09) |
|---|---|---|
| `fba/codemeter/` | codeMeter (Claude + Codex) | `01-main`, `02-hero-v2`, `03-screen-v3`, `04-services-v2`, `05-scene-alert-v2`, `06-setup-v2`, `07-scene-codex-v2`, `08-scene-private-v2`, `09-box-v2` |
| `fba/socialmeter/` | Social Meter | `01-main`, `02-hero-v2`, `03-platforms-v2`, `04-screen-v3`, `05-scene-steam-v2`, `06-setup-v2`, `07-scene-stream-v2`, `08-scene-creator-v2`, `09-box-v2` |
| `fba/sportsmeter/` | Sports Meter | `01-main`, `02-hero-v2`, `03-screen-v3`, `04-sports-v2`, `05-scene-living-v2`, `06-setup-v2`, `07-scene-gameday-v2`, `08-scene-mancave-v2`, `09-box-v2` |
| `fba/pricedisplay/` | Stock & Crypto Price Display (existing ASIN B0FQ4BW7LF, refresh) | `01-main-v2`, `02-hero-v3`, `03-screen-v4`, `04-assets-v3`, `05-scene-monitors-v3`, `06-setup-v3`, `07-scene-evening-v3`, `08-scene-gift-v3`, `09-box-v3` |

On 2026-12-28, 24 superseded slides that no page uses were deleted: v1 slides with no
successor in their slot (`05-alerts`, `07-scene-desk`, `08-box`, `09-gift` and the like) and the
generations two back (`03-screen`, `04-assets`, `07-scene-evening`). One previous generation per
slot stays (v1 `02-hero`, `05-scene-*`, `09-box` and similar; `03-screen-v2`, `04-screen-v2`; the
price display `-v2` screens and assets) so the Amazon listing can be re-uploaded from them.
Delete those when the next refresh lands.

On 2026-12-17 the four slides per listing that carried fine print (screen, platforms /
services / sports / assets, setup, box) were rebuilt for phones (~390 px wide): callout
sublabels dropped, footnotes cut to one short line at about twice the size, fewer words
per slide. The new files are `-v3` (screen) and `-v2` (the others); the `03-screen-v2`,
`04-screen-v2`, `03-platforms`, `04-services`, `04-sports`, `04-assets`, `06-setup` and
`09-box` they replace stay until no live listing uses them. The videos were re-rendered on 2026-12-19.

On 2026-12-18 all nine price display slides and its video were re-rendered on the
priceDisplay 1.0.7 price screen (price no longer runs into High/Low, timeframe on one
line, long names shrink before the date): the new files are listed in the table above,
and the slides they replace stay until the Amazon listing is re-uploaded. `video.mp4` was
overwritten in place (it is uploaded by hand, and a second 8.6 MB copy would not fit
the headroom).

On 2026-12-16, 17 slides were patched **in place** (grey capture square in the bottom-right
corner; doubled word on `pricedisplay/09-box`): these galleries are uploaded to Amazon by
hand and no feed links them, so the filenames stayed. A rebuild from
`theClaw/marketing/fba/build_gallery.py` must not bring either defect back.

On 2026-12-19 the codeMeter, Social Meter and Sports Meter `video.mp4` were re-rendered from the
current slides (`-v3`/`-v2`, no grey corner square, phone-readable text) with
`theClaw/marketing/fba/build_video.py`, overwritten in place (hand-uploaded, no headroom for a
second copy). The price display video was already re-rendered on 2026-12-18. The 17 slides patched
in place on 2026-12-16 (PR #4) and these videos must be re-uploaded by hand to the Amazon listings.

The videos do not need another render for the 2026-12-19 phone-readable hero and scene slides
(PR #9): `build_video.py` uses only the `03`, `04` and `06` slides, the white `01-main` and raw
scene photos with no text chips, never `02-hero` or the `05`/`07`/`08` scene slides (checked
2026-12-28 on frames of the codeMeter and price display videos). What still needs a hand upload to
Amazon are the 16 hero and scene slides: `02-hero-v2` and `05`/`07`/`08` scene `-v2` for codeMeter,
Social Meter and Sports Meter; `02-hero-v3`, `05-scene-monitors-v3`, `07-scene-evening-v3` and
`08-scene-gift-v3` for the price display.

On 2026-12-30 the full current 9-slide set (`01-main` to `09-box`, slots MAIN and PT01 to PT08) was
uploaded to Seller Central Image Manager for codeMeter (B0HNF1YJDW) and price display (B0FQ4BW7LF);
the live galleries there were an older kit (small text, outdated screens). Upload by Upload Images
with files named `<ASIN>.MAIN.jpg`, `<ASIN>.PT01.jpg` ... `PT08.jpg`: this replaces a slot in place, and
the slot upload buttons in Image Manager did not take a file. Social Meter (B0HNF221SX) and Sports
Meter (B0HNDYW2Q5) are Closed with no stock and were left alone; upload them the same way when they
are reactivated. The videos on Amazon were not touched.

## Feeds (`feed/`)

**Not in this repo since 2026-12-28.** This repo is public, and the feeds carry the
Amazon contributor id, marketplace ids, SKUs and prices. `feed/` is gitignored; the
files live in the private checkout `~/GIT/sm-listing-img-private/feed/`. They stay in
the git history of this public repo (no rewrite was done), so treat the ids as known.
Pages that load images from jsDelivr pin a commit SHA, not `@main`
(`codemeter-setup/wordpress.html`). The table below is the record of what each file was.

Dates are the commit date from `git log` (the day the file was made for upload; the
exact upload time to Seller Central / WordPress is not recorded). Status is read from
the history: **current** = the latest feed for those SKUs; **superseded** = replaced
by a later feed; **one-off** = a fix that has been applied and should not be re-sent.

SKU scheme: `SMV-<PLATFORM>-<FINISH>-<POWER>` (Social Meter), `SMV-GEN-...` (general
multi-platform), `CMX-CODEX` (codeMeter Codex). Power: `USBC` $119, `STDB` $139,
`ADB` (jumbo) $149.

### Amazon (Seller Central, US marketplace, "Social Meter" FBM listings)

| File | Format | Purpose | Date | Status |
|---|---|---|---|---|
| `social_meter_LCD_images.txt` | Flat file | First upload: 13 parent listings + 39 children (`SMV-<PLATFORM>-PARENT`, `-USBC/-STDB/-ADB`), SizeName variations | 2026-07-05 | Superseded |
| `social_meter_LCD_style.txt` | Flat file | Same 52 SKUs re-sent as StyleName variations | 2026-07-05 | Superseded |
| `social_meter_LCD_flat.txt` | Flat file | 39 standalone SKUs, no parents; offer activation, name-leading titles | 2026-07-05 | Superseded (deleted by `sm_individual_delete.txt`) |
| `social_meter_LCD_shopify.txt` | Flat file | Brand-neutral "Live Sales Tracker" for the 3 `SMV-SHOPIFY-*` SKUs | 2026-07-05 | Superseded (deleted by `sm_individual_delete.txt`) |
| `sm_individual_create.txt` | Flat file | 195 finish x power products (13 platforms x 15), titles without "Stand" (fixes error 18367 ITEM_STAND reclassification and 90248 is_inventory_available) | 2026-07-05 | Current |
| `sm_individual_delete.txt` | Flat file, `update_delete=Delete` | Deletes the 39 older `SMV-<PLATFORM>-<POWER>` SKUs | 2026-07-05 | One-off |
| `sm_individual_quantity.txt` | Flat file, `PartialUpdate` | Sets quantity on the 195 SKUs | 2026-07-05 | Superseded by `sm_inventory_loader.txt` |
| `sm_inventory_loader.txt` | Inventory Loader | Price + quantity 100 for the 195 SKUs | 2026-07-06 | Current |
| `sm_spotify_relist.txt` | Flat file | Re-lists the 15 Spotify SKUs with a generic title (no trademark in title) | 2026-07-06 | Current (overrides the Spotify rows in `sm_individual_create.txt`) |
| `sm_general.txt` | Flat file | 15 general multi-platform "Social Meter" SKUs (`SMV-GEN-*`), 9-platform gallery | 2026-07-06 | Current |
| `sm_general_inventory.txt` | Inventory Loader | Price + quantity for the 15 `SMV-GEN-*` SKUs | 2026-07-06 | Current |
| `sm_general_fix4.txt` | Flat file | Re-sends 4 straggler `SMV-GEN-*` SKUs, reduced to 4 images | 2026-07-06 | One-off |

FBA listings (`fba/`) were set up by hand in Seller Central from the review page; there
is no flat file for them here.

### WooCommerce (WordPress store, Products > Import)

| File | Purpose | Date | Status |
|---|---|---|---|
| `woo_youtube.csv` | `SMV-YOUTUBE` variable product + 15 variations, SEO copy | 2026-07-06 | Current |
| `woo_batch12.csv` | The other 12 platforms (twitch, spotify, bluesky, mastodon, github, npm, dockerhub, discord, steam, shopify, etsy, reddit), 16 rows each | 2026-07-06 | Current |
| `woo_generic.csv` | `SMV-GENERIC` "Social Media Counter" + 15 variations | 2026-07-06 | Current |
| `woo_categoryfix.csv` | Moves product IDs 7384, 473, 319, 324 to "Smart Devices" | 2026-07-06 | One-off |
| `woo_codex.csv` | `CMX-CODEX` codeMeter Codex product + variations (copy names OpenAI and ChatGPT) | 2026-09-14 | Current |
| `woo_codex.seo.json` | AIOSEO focus keyphrase / meta for `CMX-CODEX` (set via the AIOSEO REST API, not the importer) | 2026-09-14 | Current |

## Next relist checklist

1. Start from the **Current** feeds above, not the superseded ones.
2. Changed an image? New filename, then update the feed (see the rule above).
3. After uploading, add the feed and its date to the table here in the same commit.
