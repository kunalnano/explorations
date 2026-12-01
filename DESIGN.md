---
name: Al Sharma Personal Showcase (Smoked Obsidian & Alabaster Pearl Liquid Glass)
description: Smoked Obsidian (#07080a) and Alabaster Pearl (#eceef2) Liquid Glass Active Bento showcase with 66% continuous concentric squircles, floating Command Dock header, and global Cmd+K wayfinding.
colors:
  bg-dark: "#07080a"
  bg-light: "#eceef2"
  shell-dark: "rgba(16, 18, 23, 0.76)"
  shell-light: "rgba(250, 251, 253, 0.80)"
  tray-dark: "rgba(9, 10, 14, 0.68)"
  tray-light: "rgba(226, 230, 238, 0.62)"
  ink-dark: "#f3f4f6"
  ink-light: "#141518"
  muted-dark: "#a3a9b6"
  muted-light: "#494e58"
  cta-pearl: "#e8eaef"
  cta-pearl-ink: "#0b0c0f"
  cta-obsidian: "#181a1f"
  cta-obsidian-ink: "#f5f6f8"
  link-dark: "#6cb8ff"
  link-light: "#0052ad"
  focus-dark: "#2997ff"
  focus-light: "#0066cc"
  green-dark: "#76ba90"
  green-light: "#186135"
  accent-amber: "#c9a84c"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, SF Pro Text, IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "68px"
    fontWeight: 700
    lineHeight: 1.01
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, SF Pro Text, IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "38px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.032em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, SF Pro Text, IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.022em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.58
  label:
    fontFamily: "SF Mono, JetBrains Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  xs: "10px"
  sm: "14px"
  md: "18px"
  lg: "24px"
  xl: "32px"
  pill: "980px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "20px"
  lg: "36px"
  xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.cta-pearl}"
    textColor: "{colors.cta-pearl-ink}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.tray-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "48px"
  shell:
    backgroundColor: "{colors.shell-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.xl}"
    padding: "36px"
  tile:
    backgroundColor: "{colors.tray-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.lg}"
    padding: "12px"
---

# Design System: Al Sharma Personal Showcase

## Overview

Creative North Star: **Smoked Obsidian & Alabaster Pearl Liquid Glass Active Bento** (approved by Al Sharma on December 1, 2026 under `LOCAL-1665`).

`alsharma.com` unifies executive authority with live shipped software proof. Every core route (`/`, `/resume`, `/explorations`) floats refractive Liquid Glass shells over a static monochromatic ambient light field, defaulting before first paint to **Smoked Obsidian Dark** (`#07080a`) and switching cleanly to **Alabaster Pearl Light** (`#eceef2`) via `alsharma.theme.v1`. Dark interactive visual essays and `The Operator` keep their dedicated dark interior stages while sharing the floating squircle Command Dock chrome.

## Colors

- **Smoked Obsidian Dark (Default):** Canvas `#07080a`, Liquid Glass shell `rgba(16, 18, 23, 0.76)` (`#12141a` solid fallback), recessed tonal tray `rgba(9, 10, 14, 0.68)`, primary ink `#f3f4f6`, soft ink `#cfd3dc`, muted ink `#a3a9b6`, monochrome Pearl pill CTA `#e8eaef` with `#0b0c0f` ink, inline link `#6cb8ff`, focus ring `#2997ff`, live emerald `#76ba90`.
- **Alabaster Pearl Light (Toggle):** Canvas `#eceef2`, Liquid Glass shell `rgba(250, 251, 253, 0.80)` (`#ffffff` solid fallback), recessed tonal tray `rgba(226, 230, 238, 0.62)`, primary ink `#141518`, soft ink `#2b2e36`, muted ink `#494e58`, monochrome Obsidian pill CTA `#181a1f` with `#f5f6f8` ink, inline link `#0052ad`, focus ring `#0066cc`, live emerald `#186135`.

## Typography

- **Display & Headlines:** Apple SF Pro Display / SF Pro Text primary system stack with self-hosted `IBM Plex Sans` fallback (`/fonts/`), `700` weight, `-0.04em` display tracking (`68px` desktop / `44px` mobile), `text-wrap: balance` on all headings, and zero trailing periods on `Al Sharma` or section headings.
- **Body & Copy:** `16px` to `18.5px` with `1.54` to `1.6` leading, `max-width: 60ch` to `62ch`, `text-wrap: pretty`.
- **Monospace Metadata:** `SF Mono` / self-hosted `JetBrains Mono` (`11.5px` to `12px`) with `font-variant-numeric: tabular-nums` on metrics and years.

## Layout

- **Container:** `1280px` max width, `20px` vertical shell gap, responsive `12px` to `24px` outer gutters.
- **First Viewport Active Bento:** `7fr / 5fr` desktop split pairing executive identity and 4-stat strip (`$125M+`, `135%+`, `34+`, `10+ Live`) on the left with an interactive 4-tab live artifact stage on the right.
- **Shipped Grid:** 12-column asymmetric Bento (`span 6` flagship systems, `span 4` product tiles, collapsing to 2 columns at `<= 1020px` and 1 column at `<= 640px`).

## Elevation & Depth

- **Refractive Shells:** `backdrop-filter: blur(28px) saturate(130%)`, `1px solid var(--edge)`, `inset 0 1.5px 0 var(--spec)` top specular catchlight, and deep offset ambient shadow.
- **Flat Tonal Trays Inside Shells:** Child tiles inside a `.lg-surface` shell use borderless tonal contrast (`background: var(--tray)`, `border: none`) rather than stacked card borders, preventing nested-card visual clutter.

## Shapes

- **66% Concentric Squircles:** `:root` sets `--sq-mult: 1; --sq-shape: round;` and upgrades inside `@supports (corner-shape: superellipse(1.36))` to `--sq-mult: 1.23; --sq-shape: superellipse(1.36);`.
- **Concentric Scale:** `--radius-xl` (`32px` outer shells), `--radius-lg` (`24px` tiles), `--radius-md` (`18px` media frames), `--radius-sm` (`14px` inputs and tabs), `--radius-xs` (`10px` chips), `--radius-pill` (`980px` capsule buttons).

## Components

- **Floating Squircle Command Dock (`.cmd-dock`):** Sticky inset squircle bar (`top: 12px`) holding `Al Sharma` + green `Port.io AMER + DVC` status pill on the left, recessed section/route `<a href>` capsule in the center, and `Index Cmd+K` (switching cleanly to `Menu` on `<= 640px` viewports) + `Pearl Light / Obsidian Dark` toggle (`Light / Dark` at `<= 480px` down to `320px` reflow width, hidden on forced-dark simulations) + `Contact` pill CTA on the right.
- **Quick-Jump Command Palette (`CommandPalette.jsx`):** Native `<dialog>` modal triggered by `Cmd+K` / `Ctrl+K` or the header `Index` / `Menu` button, grouping all 39 destinations (5 core pages, 10 shipped systems, DVC Studios films, and all 20 interactive visual essays) with `ArrowUp`/`ArrowDown`/`Enter` combobox keyboard navigation and `aria-live` result announcements.
- **Liquid Glass Contact Drawer (`#contact-panel`):** Right-hand inset squircle drawer using semantic `<form novalidate>`, `3.4:1` non-text input borders (`rgba(255, 255, 255, 0.38)` dark / `#6e727c` light), `forced-colors`-safe `outline` focus rings, per-field `aria-invalid` focus recovery, non-destructive confirmation toggle, honeypot, and 60-second cooldown.

## Do's and Don'ts

- **Do** lead with `<h1>` / `<h2>` directly and place metadata pills or sublines beneath the heading.
- **Don't** put trailing dots after `Al Sharma` or display titles, don't place uppercase kicker eyebrows above headings, don't nest bordered cards inside bordered cards, and never include em dashes (`U+2014`) or internal tool provenance.
