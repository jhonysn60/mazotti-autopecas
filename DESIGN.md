---
name: Mazzoti
description: "Consulta de autopeças guiada do veículo à peça."
colors:
  primary: "#d32331"
  primary-hover: "#b91e2b"
  foreground: "#171819"
  background: "#f4f4f2"
  surface: "#ffffff"
  secondary: "#e9e9e6"
  muted: "#ececea"
  muted-foreground: "#686968"
  border: "#d8d8d5"
  input: "#d0d0cd"
  destructive: "#ba1524"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(58px, 6.8vw, 88px)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(42px, 5vw, 64px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Source Sans 3 Variable, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Source Sans 3 Variable, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 620
rounded:
  sm: "3px"
  md: "4px"
spacing:
  field-gap: "12px"
  section: "120px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    height: "44px"
  input:
    backgroundColor: "#fcfcfb"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    height: "42px"
---

# Design System: Mazzoti

## Overview

**Creative North Star: “Linha de Aplicação”**

A red application ribbon guides workshop users from vehicle details to the part they need. Real vehicle and auto-parts photography grounds the technical sequence in a working shop. Condensed, assertive headlines pair with practical sans-serif copy, white cards, paper-gray backgrounds, and crisp black text.

The palette stays within Mazzoti's white, black, red, and gray direction. Common controls use the existing shadcn/ui source components. The form prepares and copies a summary for the user; it does not transmit a request or confirm compatibility or inventory.

**Key Characteristics:**
- Red application line connects vehicle to part.
- Real automotive photography anchors the page.
- Compact, direct information hierarchy for workshop use.
- shadcn/ui source components provide buttons, cards, and inputs.

## Colors

A restrained red, black, white, and gray palette uses red for actions and route markers against quiet paper-like surfaces.

### Primary
- **Mazzoti Red** (#d32331): Main actions, application ribbon, selected emphasis, and category icon blocks.
- **Action Red Hover** (#b91e2b): Hover state for primary actions.

### Neutral
- **Ink** (#171819): Main text and wordmark.
- **Paper Gray** (#f4f4f2): Page background and numbered step markers.
- **White** (#ffffff): Cards and primary action text.
- **Soft Gray** (#e9e9e6, #ececea): Secondary and muted surfaces.
- **Quiet Text** (#686968): Supporting copy.
- **Divider Gray** (#d8d8d5): Card outlines and section separators.
- **Field Gray** (#d0d0cd): Input border token.
- **Error Red** (#ba1524): Destructive and validation feedback.

### Named Rules
**The Application Line Rule.** Red carries the path between vehicle and part and marks key actions; keep it legible against the neutral paper surfaces.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif fallback)
**Body Font:** Source Sans 3 Variable (with Arial, sans-serif fallback)

**Character:** Condensed, heavy headlines establish hierarchy quickly; Source Sans 3 keeps form labels and explanatory copy readable at compact sizes.

### Hierarchy
- **Display** (700, clamp(58px, 6.8vw, 88px), 0.88): Main opening headline.
- **Headline** (700, clamp(42px, 5vw, 64px), 0.95): Section headings, with smaller responsive variants.
- **Body** (400, 15px, 1.55): Introductory context; supporting text uses smaller sizes as observed.
- **Label** (620, 11px): Field labels and small interface annotations.

### Named Rules
**The Fast Scan Rule.** Use Barlow Condensed for prominent section headlines and Source Sans 3 for details, form controls, and navigation.

## Layout

Desktop content uses a centered maximum width of 1320px, expanding to 1360px on very wide screens. Header, opening, category, steps, action strip, and footer share that alignment. The desktop request fields and red submit action sit together in one horizontal row; around 1100px the form wraps to a two-column layout and the action spans the row. At 900px side gutters reduce to 20px; at 640px they reduce to 16px. The opening changes from a two-column heading to one column on mobile, while the request card, category grid, and steps adapt to narrower widths. Preserve the connected application sequence and keep the request form prominent.

## Elevation & Depth

Depth is restrained. Most surfaces rely on white against paper gray, fine gray borders, and spacing. The request card has a subtle shadow (`0 14px 36px #1718190b`); category cards lift slightly on hover. Photography uses a dark bottom gradient for readable captions.

## Shapes

Use compact, nearly square corners: 3px for inputs and actions, 4px for the main request card. Category cards and image blocks are rectangular. Fine borders separate panels and sections; the step sequence alone uses circular numbered nodes.

## Components

### Buttons
- **Character:** Direct, compact actions with red reserved for the main next step.
- **Shape:** 3px radius.
- **Primary:** Mazzoti red with white text; the request action sits inline with the four vehicle/part fields on desktop and spans the form width at narrower breakpoints. It is 44px tall.
- **Hover / Focus:** Hover darkens to #b91e2b. Keyboard focus uses the shared red ring treatment from shadcn/ui.
- **Secondary:** Outline action is used for the prepared-summary copy action.

### Cards / Containers
- **Corner Style:** 4px for the request card; category cards remain rectangular.
- **Background:** White on the paper-gray page.
- **Shadow Strategy:** Subtle shadow on the request card; category cards use border and hover movement.
- **Border:** Fine neutral gray.
- **Internal Padding:** Request card uses 24px 30px 18px on desktop and 24px 19px 20px on mobile.

### Inputs / Fields
- **Style:** Four 42px high fields for make, model, year, and part share one desktop form row with the red action; narrower screens wrap them into two columns. Inputs use a near-white background, fine gray border, and 3px corners.
- **Focus:** Red border and a 2px translucent red ring.
- **Error:** Red border and compact inline error text.

### Navigation

The sticky header uses translucent paper gray, a fine lower border, and blur. Desktop navigation is a horizontal row. At 640px and below it becomes a collapsible vertical menu. Hovered links shift to Mazzoti red.

### Signature Component: Application Ribbon

A thin red rule connects the uppercase “VEÍCULO” and “PEÇA” endpoints. Keep this vehicle-to-part progression near the opening; it is not an inventory or compatibility indicator.

### Signature Component: Automotive Photography

Use real vehicle and auto-parts imagery with restrained saturation. Keep image captions readable over the subtle bottom gradient. Current imagery is sourced from Unsplash.

## Do's and Don'ts

### Do:
- **Do** preserve the red route from vehicle to part as a structural accent.
- **Do** use Barlow Condensed for large headings and Source Sans 3 for functional text.
- **Do** keep cards, controls, and dividers within the compact square-corner style.
- **Do** use real vehicle and parts photography with restrained saturation.
- **Do** build common controls from the existing shadcn/ui source components.

### Don't:
- **Don't** present the prepared form summary as a transmitted request, inventory result, or confirmed fitment.
- **Don't** add unsupported business claims about price, stock, delivery, warranty, or specialization.
- **Don't** replace workshop photography with obviously synthetic-looking imagery.
