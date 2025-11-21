# Style Guide

This guide defines tokens and usage so design remains consistent and quickly adjustable.

## Color Tokens (edit in `src/styles/tokens.css`)
- Primary violet ramp: `--brand-400` `#A78BFA`, `--brand-500` `#8B5CF6`, `--brand-600` `#7C3AED`, `--brand-700` `#6D28D9`
- KPI highlight: `--kpi-lime` `#D4FF3F`
- Success: `--mint-500` `#06D6A0`
- Callouts: `--orange-500` `#F59E0B`
- Dark surfaces: `--bg-950` `#0E0A19`, `--bg-900` `#151226`, `--bg-800` `#1C1831`
- Border: `--border` `#2A2740`

Usage
- Text on brand or gradients: use `--text-on-brand`
- Focus outline: `--focus-ring`
- Background gradient: `--color-background`

## Typography
- Base family: var `--font-sans`
- Scale: `--font-size-100` … `--font-size-900`
- Line-height tokens: `--lh-tight`, `--lh-normal`, `--lh-loose`

## Spacing & Radius
- Spacing scale: `--space-1` … `--space-10` (0.25rem → 4rem)
- Radius scale: `--radius-0` (sharp) → `--radius-3` (28px for panels)

## Shadows
- `--shadow-1`: subtle cards
- `--shadow-card`: hero + mission block depth

## Components
- Buttons
  - Primary uses `--color-primary`; focus uses `--focus-ring`
  - Secondary uses transparent background and subtle border
- Cards
  - Base card color: `--color-surface`
  - Highlight cards: gradients mixing `--brand-500` + `--bg-900`

## Accessibility
- Color contrast: ensure AA for text on backgrounds
- Focus styles: always visible and consistent
- Motion: avoid large, continuous animations by default
