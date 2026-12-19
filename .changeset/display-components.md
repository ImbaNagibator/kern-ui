---
'@kernui/ui': minor
---

Add the navigation and display components that complete the minimal core: `Tabs`, `Accordion`,
`Alert`, `Avatar`, `Skeleton` and `Separator`.

- `Tabs` with `TabsList`, `TabsTrigger` and `TabsContent`: roving tabindex, Arrow keys and
  Home/End with wrapping over enabled tabs, automatically generated ARIA ids for tablist, tabs and
  tabpanels, automatic or manual activation, horizontal and vertical orientation, hidden inactive
  panels and controlled/uncontrolled value.
- `Accordion` with `AccordionItem`, `AccordionTrigger` and `AccordionContent`: single mode with
  optional `collapsible` closing, multiple mode, disabled root/items, native button triggers with
  `aria-expanded`/`aria-controls`, region content with `aria-labelledby` and `hidden`, and
  controlled/uncontrolled values.
- `Alert` with `AlertTitle` and `AlertDescription`: five semantic tones (neutral, info, success,
  warning, danger), optional decorative icon, `role="alert"` by default with role override for
  status messages and tone-based tokens.
- `Avatar` with `AvatarImage` and `AvatarFallback`: three sizes, image load/error tracking so the
  initials fallback appears while loading and returns on failure, and ref forwarding.
- `Skeleton`: decorative loading placeholder with `aria-hidden`, five corner radii, shimmer
  animation disabled under reduced motion.
- `Separator`: horizontal or vertical divider, semantic `role="separator"` with
  `aria-orientation` by default and `decorative` mode that hides it from assistive technology.

Each component ships with token-based styles, JSDoc-annotated props, documentation pages with live
examples and a playground, and jsdom tests.
