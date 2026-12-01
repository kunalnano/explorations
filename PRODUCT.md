# Product

## Platform

web

## Users

Enterprise founders, CEOs, VPs of Customer Success and Engineering, recruiters, and technical builders evaluating Al Sharma as a post-sales executive for developer platforms and as the founder-builder behind Dark Vector Cognition.

## Product Purpose

`alsharma.com` is Al Sharma's personal showcase and interactive anthology. It presents his 15+ year executive post-sales track record ($125M+ cumulative ARR book, 135%+ net revenue retention, 34+ technical CSMs, engineers, and team members hired and developed across Port.io, Harness, Snyk, HashiCorp, and Western Digital) directly alongside his live shipped software products, metered APIs, open-source repositories, DVC Studios films, 20 interactive visual essays, full-screen WebGL galaxy (`The Operator`), and six-destination travel bucket list.

## Positioning

Unlike text-only executive biography sites or mock-only portfolios, `alsharma.com` pairs enterprise post-sales leadership proof with 10+ live commercial and open-source software systems (`MergeLock`, `filings.tools`, `pdfmd.dev`, `MapLedger`, `Moment`, `QuarterMaster`, `File Room`, `Grand Mornings`, `Witness`, `HELM` / `Instrument UI`) and 20 playable in-browser simulations in the first two viewports.

## Operating Context

Deployed as static assets on Cloudflare Pages (`alsharma-com`, `not_found_handling: "404-page"`, zero Worker invocation overhead) under a strict `script-src 'self'` Content Security Policy with self-hosted typography and metadata-stripped WebP imagery.

## Capabilities and Constraints

- Routes: `/` (`Home`), `/resume`, `/explorations`, `/operator`, `/travel`, `/404.html`, plus hash routes for all 20 interactive visual essays and a global `Cmd+K` quick-jump index.
- Contact drawer posts via JSON to Formspree with honeypot protection, 60-second client cooldown, field length caps (`100` / `254` / `5000`), focus trap, and direct `hello@darkvectorcognition.ai` fallback.
- Public guardrails: zero em dashes (`U+2014`) anywhere in source or copy; zero inline event handlers, and zero external font stylesheets on initial load or core routes (`/`, `/resume`, `/explorations`).

## Brand Commitments

- Wordmark and display name read `Al Sharma` without a trailing period, paired in the floating squircle Command Dock with the live green `Port.io AMER + DVC` status pill.
- Two official site themes (`Smoked Obsidian Dark` `#07080a` default before first paint, and `Alabaster Pearl Light` `#eceef2` toggle persisted in `alsharma.theme.v1`) unified with `darkvectorcognition.ai` `DESIGN.md v4.0` and 66% continuous concentric squircles.

## Evidence on Hand

- Career metrics: `$125M+` cumulative enterprise ARR book, `135%+` NRR on Snyk enterprise book, `34+` technical CSMs, engineers, and team members hired and developed across organizations, `3` post-sales orgs built or rebuilt (`Snyk`, `Harness`, `Port.io`).
- Live shipped systems: `MergeLock`, `filings.tools`, `pdfmd.dev`, `MapLedger`, `Moment`, `QuarterMaster`, `File Room`, `Grand Mornings`, `Witness`, `HELM` & `Instrument UI`, plus DVC Studios (`13,000+` YouTube subscribers) and 20 interactive visual essays.
