---
name: "IronLog — iOS Strength Training Design System"
description: "Dark-mode-first iOS Human Interface Guidelines design system for IronLog, built for powerlifting, streetlifting, and bodybuilding athletes."
---

## Overview

IronLog is a serious, high-contrast iOS strength training tool designed for powerlifters, streetlifters, and bodybuilders. Its aesthetic pairs Apple Human Interface Guidelines (large collapsing titles, native 5-tab bar, grabber bottom sheets, Dynamic Island Live Activities, 44 pt minimum tap targets) with a focused, zero-clutter dark surfaces palette (`#0D0D0F` canvas, `#1A1A1E` elevated cards) punctuated by electric lime (`#C6FF3D`) for active actions and completion, and reserved orange (`#FF8A1F`) exclusively for personal records (PRs).

## Colors

The palette is dark-mode-first, anchored on a near-black canvas (`#0D0D0F`) and elevated charcoal cards (`#1A1A1E`) to prevent light-text halation in dimly lit gyms.

- **Primary (`#C6FF3D`):** Electric lime used for primary CTAs, active tab indicators, completed set checkmarks, and active rest timer progress.
- **PR Orange (`#FF8A1F`):** Reserved strictly for personal record badges, trophy highlights, and PR celebration moments.
- **Surfaces:** Step outward from `#0D0D0F` (`surface`) to `#141417` (`surface-container-low`), `#1A1A1E` (`surface-container`), and `#242429` (`surface-container-high`).
- **Text:** Crisp white (`#FFFFFF`) for primary text and large lift numerals; neutral grey (`#ADAAAD`) for secondary metadata and previous-set references.

```yaml
colors:
  primary: "#C6FF3D"
  on-primary: "#141F00"
  primary-container: "#263500"
  on-primary-container: "#D7FF81"
  pr-orange: "#FF8A1F"
  on-pr-orange: "#1F0D00"
  pr-orange-container: "#301400"
  on-pr-orange-container: "#FFB783"
  surface: "#0D0D0F"
  on-surface: "#FFFFFF"
  on-surface-variant: "#ADAAAD"
  surface-container-low: "#141417"
  surface-container: "#1A1A1E"
  surface-container-high: "#242429"
  outline: "#313032"
  outline-variant: "#242429"
  error: "#FF5449"
  on-error: "#410002"
  error-container: "#410002"
  on-error-container: "#FFB4AB"
```

## Typography

Because Apple's SF Pro is not hosted on Google Fonts, **Inter** is used as the closest geometric neo-grotesque substitute for all headlines, body copy, and large tabular numerals (`tabular-nums`), paired with **JetBrains Mono** for timer countdowns and barbell plate math.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 41px
    letterSpacing: -0.4px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 25px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  metric-xl:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
    fontFeature: '"tnum" 1'
  metric-xl-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
    fontFeature: '"tnum" 1'
  metric-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
    fontFeature: '"tnum" 1'
  metric-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.2px
    fontFeature: '"tnum" 1'
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Designed for iPhone 15 Pro (`393 × 852 pt`) with thumb-friendly one-handed ergonomics. All interactive controls maintain a minimum `44px` tap target. Content respects the top Dynamic Island safe area (`54px`) and bottom home indicator / native tab bar clearance. Horizontal page padding is `16px` (`gutter-lg`), with `12px`–`16px` card spacing.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 20px
  gutter-2xl: 24px
  section: 28px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`#0D0D0F` → `#1A1A1E` → `#242429`) and subtle `1px` hairline dividers (`#242429` / `#313032`) rather than drop shadows. Floating overlays—such as the iOS bottom tab bar, floating rest timer bar, and bottom sheets with grabber handles—use subtle translucent dark surfaces (`surface-container`) with top hairline separation.

## Shapes

Cards and primary containers use generous iOS-native `16px`–`20px` corner radii (`rounded-md` / `rounded-lg`), while inner inputs, set cells, and segmented controls step down to `8px`–`12px`. Pills, badges, and primary action buttons use `rounded-full` or `rounded-md`.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Interactions mirror iOS tactile haptics: fast `100ms` pressed-state scale-down (`scale-95`), crisp checkmark bounce on set completion, and smooth `250ms` decelerating sheet presentations.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Direct, utilitarian, and encouraging without fluff. Use sentence case for headers and labels, concise verb-first CTAs ("Start Workout", "Log Set", "Finish"), and consistent unit formatting (`140 kg`, `80 + 20 kg`, `RPE 8.5`) with tabular numerals everywhere.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
