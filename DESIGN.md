# DESIGN.md: Atlas Spasial TBC Kota Semarang 2024

## Design Read
Reading this as: academic spatial epidemiology WebGIS portal for university examiners, public-health readers, and seminar reviewers, in a warm editorial atlas style inspired by the user's Horizons reference, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Identity & Mood
- Identity: Editorial cartographic publication and transparent research repository for Universitas PGRI Semarang (SENS 11 / UAS SIG 2024).
- Mood: Warm, printed-atlas clarity, grounded in verifiable public-health numbers rather than dark neon sci-fi dashboard clichés.
- Theme Support: Light mode default (Editorial Parchment `#F5EFE2`, matching the user's Horizons visual reference) paired with a fully verified Dark mode toggle (Editorial Peat `#181A16`) so readers can inspect maps comfortably in any lighting condition.

## Dials
- Dial: ENERGY 2 / RHYTHM 3 / MOTION 1
- ENERGY 2 (Balanced): Confident serif display headline and bold tabular statistics balanced by calm archival surfaces and crisp 1px structural rules.
- RHYTHM 3 (Varied): Deliberately varied section compositions across the 8 active sections (asymmetric editorial hero brief, two-column epidemiological narrative + hospital-vs-Puskesmas breakdown bar, full-width interactive map studio embedded inside the Indonesia OpenStreetMap canvas with live inspection drawer, interactive scatter + K-Means cluster cards, tabbed searchable data repository, horizontal 5-stage methodology pipeline + formula ledger, 3-author monogram roster, and static-host-ready contact desk).
- MOTION 1 (Calm): Purposeful hover, focus, and tab state transitions only, zero endless loops or scroll-jacking, respecting `prefers-reduced-motion: reduce`.

## Palette (2 Core Neutrals/Inks + 1 Secondary Earth + 1 Deliberate Accent)
1. Core Surfaces & Inks (Light): Canvas `#F5EFE2`, Card `#FBF8F1`, Primary Ink `#1F231D` (13.92:1 on canvas, 15.04:1 on card), Secondary Ink `#484F43` (7.41:1 on canvas, 8.00:1 on card), UI Boundary `#736D5E` (4.49:1 on canvas, passes 3:1 non-text contrast).
2. Core Surfaces & Inks (Dark): Canvas `#181A16`, Card `#22251F`, Primary Ink `#F3EFE4` (15.25:1 on canvas, 13.51:1 on card), Secondary Ink `#C2C7BA` (10.16:1 on canvas, 9.00:1 on card), UI Boundary `#8A9082` (5.34:1 on canvas).
3. Secondary Structural Color: Deep Forest `#1E3F33` (Light) / `#9ED4BE` (Dark) for demographic comparison series and verified source tags.
4. One Deliberate Accent: Warm Ochre `#E6D07A` with `#1F231D` ink (10.38:1 contrast), pulled directly from the user's Horizons reference CTA button and used sparingly on primary actions, active map/table tabs, and the active identity rule. Semantic Terracotta `#8F2D1E` (Light) / `#F4A698` (Dark) is reserved strictly for high-vulnerability TBC data encoding.

## Typography
- Display & Section Headings: `Newsreader` (fallback `Georgia`, serif) because a literary editorial serif mirrors the Horizons reference headline and frames the WebGIS as a serious scientific publication.
- UI, Body & Tabular Data: `Plus Jakarta Sans` (fallback system sans-serif) with `font-variant-numeric: tabular-nums` on every metric, coordinate, and table column so 16-district numbers align vertically without jitter.

## Identity Motif
- Top full-width 1px structural rule under the masthead paired with numbered archival section indices (`01` through `08`) in serif numerals, giving every section the feel of a curated cartographic monograph.

## One-Line Reasons for Major Decisions (R-31)
- Warm parchment `#F5EFE2` canvas: matches the user's Horizons reference image and eliminates the dark-neon AI dashboard look while maintaining 13.92:1 text contrast.
- Light/Dark theme toggle: fulfills R-21 and R-34 so examiners can switch between print-like parchment and low-glare dark mode without losing contrast.
- Varied 8-section compositions: follows the user's updated WebGIS structure (`Beranda` to `Kontak`, with `Sitasi` removed per explicit request) while matching RHYTHM 3 so no two adjacent sections repeat the same grid.
- `Newsreader` + `Plus Jakarta Sans` pairing: gives editorial authority to Indonesian academic headings while keeping dense epidemiological tables crisp and tabular-aligned.
- Mixed border radii (`6px` inputs/buttons, `10px` panels, `2px` map swatches): distinguishes interactive controls from content containers (R-11) instead of making everything pill-shaped.
- Direct interactive SVG scatter plot + iframe Leaflet studio: lets readers verify Pearson/Spearman anomalies (`Semarang Timur`, `Tugu`, `Mijen`) directly on hover and tap without external chart bloat.
- No decorative icons or AI avatars: uses real map geometry, real 2024 BPS/Dinkes data, and author initial monograms (`MA`, `BA`, `AK`) to respect R-04, R-17, and R-23.
