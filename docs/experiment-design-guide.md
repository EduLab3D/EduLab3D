# Experiment Design Guide

How to build, style, test, and ship a new experiment in EduLab3D.

This guide is the contract for everything under `src/experiments/`. It is written
for contributors adding experiment #4 and beyond. An experiment that follows it
is reviewable, teachable, works on a school laptop and a phone, and cannot ship a
broken catalogue card.

---

## 1. What an experiment is

An experiment is one teachable claim made visible through one manipulated
variable:

1. The student changes **one** thing.
2. The scene responds **within one frame**.
3. A readout **states the resulting value with units**.
4. The copy names the relationship the student should notice.

If a control does not change anything a student can see or read, the control is
broken, even if the slider moves. If the copy claims a relationship the model
does not produce, the copy is broken, even if the scene renders.

Every experiment must answer these before implementation:

- Claim: `Pressure rises as volume falls.`
- Variable: piston length.
- Observable: piston position, molecule density, pressure and volume readouts.
- Boundary case: total internal reflection at the critical angle, or boiling
  point at low pressure.

---

## 2. Architecture contract

```
src/
  experiments/
    <Name>.tsx            page: default export, lazily imported by the registry
    registry.ts           metadata + route table (single source of truth)
  physics/
    <topic>.ts            pure physics: no React, no three
    <topic>.test.ts       Vitest assertions on that module
  components/
    CanvasFallback.tsx    shared no-WebGL message
  i18n.ts                 all copy, 5 locales
  App.css                 shared chrome classes
```

Rules:

- **The page owns no physics.** Boiling points, ray traces, and gas laws live in
  `src/physics/` and are imported by the page.
- **The physics module owns no rendering.** It exports numbers and plain objects
  only. That is what makes it testable.
- **The registry owns no page code.** It imports the lazy component and stores
  metadata.
- **Units are explicit in names.** `temperatureC`, `pressureAtm`, `lengthCm`,
  `volumeM3`, `angleDeg`. Never a bare `value`.
- **Constants are named.** No magic `760`, `0.04`, or `2.4` inside a component.

---

## 3. Registering the experiment

Add one entry to `src/experiments/registry.ts`:

```ts
const PendulumPlayground = lazy(() => import('./PendulumPlayground'))

{
  id: 'pendulum-playground',
  title: 'Pendulum Playground',
  summary:
    'Set length and mass to explore how a pendulum’s period changes and compare runs side by side.',
  level: 'Beginner',        // 'Beginner' | 'Intermediate' | 'Advanced'
  duration: '5 min',
  focus: 'Physics',
  tags: ['Energy', 'Motion'],
  status: 'live',           // 'live' | 'planned'
  component: PendulumPlayground,
}
```

What the registry already guarantees:

- The catalogue card and the route are derived from the same entry. A live card
  cannot 404.
- `status: 'planned'` with `component: null` renders the card with a disabled
  "Coming soon" CTA and creates no route.
- Metadata is read by `App.tsx`; do not duplicate the experiment array there.

Lifecycle: ship a planned entry as soon as the concept is approved, then flip it
to `live` in the same commit that lands the page and its tests. Never leave a
`live` entry pointing at a page that does not exist.

Catalogue copy must also exist in `src/i18n.ts` under
`experiments.<id>.title` and `experiments.<id>.summary` in **all five locales**.
The registry strings are the English fallback, not the source of truth.

---

## 4. Physics module standard

One module per concept, plain exported functions, doc comment for each
non-obvious formula.

```ts
// src/physics/pendulum.ts
/** Period of a small-angle pendulum, in seconds. */
export const smallAnglePeriodS = (lengthM: number, gravityMPerS2 = 9.81) =>
  2 * Math.PI * Math.sqrt(lengthM / gravityMPerS2)
```

Requirements:

- Handle the edges the UI can reach: zero, clamp limits, exactly the critical
  angle, exactly the transition pressure. Decide the inclusive/exclusive side and
  encode it in a test.
- Clamp in the module, not only in the component.
- State approximations in the module comment **and** in the UI when a student
  could reasonably ask (see the refraction "simplified model" note).
- If an equation comes from a source with a validity range (Antoine, Fresnel),
  record the range next to the coefficients.

Tests are not optional. Minimum for a new experiment:

```ts
// src/physics/pendulum.test.ts
import { describe, expect, it } from 'vitest'
import { smallAnglePeriodS } from './pendulum'

describe('pendulum period', () => {
  it('is about 2.0 s for a 1 m pendulum', () => {
    expect(smallAnglePeriodS(1)).toBeCloseTo(2.006, 2)
  })

  it('grows with the square root of length', () => {
    expect(smallAnglePeriodS(4) / smallAnglePeriodS(1)).toBeCloseTo(2, 5)
  })
})
```

Use `toBeCloseTo` with a precision tied to what the UI displays. Assert the
teaching claim directly: the pressure at half volume, the critical angle for
glass into air, the phase at the boundary.

---

## 5. Page anatomy

Two layouts exist. Pick one; do not invent a third.

### A. Scroll page (controls + scene panels)

Used by Water State Changes. Content can be long: prompts, facts, printable
notes.

```
.page-shell / .water-page
  .page-header
    .page-eyebrow, .page-title, .page-lede, .placeholder-pill
  .water-lab__grid
    .glass-panel                controls, metrics, phase card
    .glass-panel --scene        canvas + hint
  .water-section                teacher prompts, facts
```

Classes live in `src/App.css`. Reuse them; a scroll page with bespoke chrome is
a review block. New pages use the generic names (`.lab-sections`,
`.metric-grid`, `.metric-card`, `.control-stack`, `.segmented`, `.panel-note`);
the `water-*` classes are the older aliases used by Water State Changes.

### B. Full-bleed lab (scene behind a floating panel)

Used by Boyle's Law and Refraction.

```tsx
<div className="lab-page page-enter">
  <div className="lab-scene" style={{ background: '…' }}>
    <Canvas camera={{ position: [4, 4, 6], fov: 50 }} shadows fallback={<CanvasFallback />}>
      …
    </Canvas>
    <div className="lab-hint">{t('…drag_hint')}</div>
  </div>

  <div className="lab-overlay">
    <header className="lab-header">back link, h1, optional subtitle</header>
    <div className="lab-panel">controls and readouts</div>
  </div>
</div>
```

`.lab-panel` docks to the bottom as a sheet at ≤720px automatically. Do not set
a fixed panel `width`, `top`, or `transform` in a new inline style; those
overrides are what the media query corrects. If you need a variant, add a
modifier class in `App.css`.

---

## 6. Visual language

The site is dark-first. Experiments share one material and one type system.

### Surface

| Role | Value |
| --- | --- |
| Page base | `#05030a` |
| Scene gradient | `radial-gradient(circle at top, #0f172a 0%, #020617 70%)` |
| Scroll glass panel | `rgba(7, 4, 12, 0.65)` + `blur(18px)` |
| Lab panel | `rgba(2, 6, 23, 0.85)` + `blur(20px)` |
| Panel border | `1px solid rgba(148, 163, 184, 0.25)` |
| Inner card | `rgba(15, 23, 42, 0.8)` |

### Text

| Role | Value |
| --- | --- |
| Primary | `#fff` |
| Secondary | `rgba(255, 255, 255, 0.75–0.8)` |
| Muted | `rgba(255, 255, 255, 0.5–0.6)` |
| Eyebrow | uppercase, `letter-spacing: 0.25em`, `0.72–0.78rem` |

### Accent per experiment

Each experiment gets one accent, used for the active slider, the highlighted
readout, and the primary CTA:

| Experiment | Accent |
| --- | --- |
| Water State | `#4be5ff` |
| Boyle's Law | `#38bdf8` |
| Refraction | `#c084fc` |
| Pendulum | `#34d399` |
| Planet Orbit | `#7dd3fc` |
| Circuits | `#fbbf24` |
| Plate Tectonics | `#f97316` |
| Charles's Law | `#fb7185` |
| Buoyancy | `#22d3ee` |
| Convex Lens | `#a3e635` |

A new experiment picks a hue not already in the catalogue and uses it
consistently. Do not use the accent for body text.

Data colours are separate and semantic: potential energy is `#fbbf24`, kinetic
energy is `#38bdf8`, and warning/fault features use the experiment accent. A new
experiment reusing a data colour does not need to change it.

### Shape and scale

- Panels: `1.5rem`; scroll glass panels: `2rem`.
- Cards and metric tiles: `1rem–1.2rem`; pills and buttons: `999px`.
- Page title: `clamp(2.1rem, 3vw, 3.4rem)`; lab title: `2.5rem`; readout:
  `1.8rem`; label: `0.85–0.9rem`.
- Gap rhythm: `0.8rem` inside groups, `1.5rem` between groups, `clamp(2rem, 4vw, 3rem)`
  between page sections.

Motion budget: `0.2s` ease for hover and state; `page-enter` for route entry.
Only the simulation itself may animate perpetually. No decorative continuous
animation in chrome.

---

## 7. Controls and affordances

- **One control per manipulated variable.** Two controls that move the same
  value is a block.
- **Every control shows label, current value, and unit together.** Example:
  `Pressure (3.00 atm)`, not `Pressure` with the number elsewhere.
- **Associate labels with inputs.** Use `htmlFor`/`id` (or wrap the input). Every
  range input in this repo must be reachable and named for screen readers.
- **Show the range.** Put min and max at the ends of a slider; put the live value
  in the accent color.
- **Step matches precision.** `step="0.05"` for atm, `step={0.1}` for cm, and
  format the readout to the same number of decimals.
- **Range must include the teaching case.** If the lesson is "boiling point
  climbs with pressure", the pressure slider must reach a pressure where the
  boiling point visibly differs.

### Dragging in 3D

Treat a 3D drag like a real instrument:

- The draggable mesh is the affordance. Make the hit target at least as large as
  the visible handle; never cover the scene with an invisible plane.
- Record a grab offset on pointer down; never snap the value to the click point.
  Boyle's `PistonHandle` is the reference implementation.
- Track movement on `window` during the drag so the object follows the pointer
  outside the hit area; clean up listeners on pointer up, cancel, and unmount.
- Disable `OrbitControls` while the handle is hovered or dragged. Camera and
  object must never move from the same gesture.
- Change the cursor (`ns-resize`) on hover and restore it on leave/unmount.

### Hints

One hint per distinct action. The scene hint explains camera controls; the panel
hint explains the manipulated variable. Do not render the same string twice.
Do not promise behaviour the model lacks.

---

## 8. Copy and pedagogy

All user-visible text goes through `t()`. No hardcoded labels, chips, or button
text.

Namespaces:

```
experiments.<id>.title / .summary     catalogue card
<experiment_id>.*                     page copy (e.g. water_state.*, boyle_lab.*)
common.*                              level names, shared strings
```

Required page keys:

- `title`, `lede`: the lede states *manipulation → observation*.
- Control labels with units.
- Readout labels.
- One hint.
- Three teacher prompts: predict, pause at a boundary, extend.
- Facts: at least one number a teacher can quote, with units.
- Phase/state descriptions where the scene shows discrete states.

Copy rules:

- Name the physical quantity, not the widget: "boiling point at this pressure",
  not "temperature limit".
- If the simulation approximates, say so in the panel (see
  `refraction_lab.simplified_note`).
- Do not claim a visual response that does not exist. The Water tip about the
  boiling point climbing is only allowed because the model uses the saturation
  curve.
- Keep the summary under about 140 characters so cards stay even.

Locale coverage is enforced: `src/i18n.test.ts` fails when a locale is missing a
key or defines an extra one. Add every new key to `en`, `ko`, `ja`, `zh`, and
`es` in the same commit. Untranslated copy silently falls back to English and is
treated as a defect, not a follow-up.

---

## 9. Performance budgets

The target device is a school laptop with integrated graphics and a projector.

- **No per-frame allocation.** Hoist vectors, raycasters, and scratch objects
  into `useMemo` or refs. Boyle's drag and molecule bounds are the pattern.
- **No geometry work in render.** Never `geometry.clone()` in JSX. Clone once in
  `useMemo`, dispose in a cleanup effect (see `PhaseBlob`).
- **Normals are not free.** `computeVertexNormals()` on a 1,280-face mesh every
  frame is avoidable; update at a lower rate or not at all when distortion is
  radial.
- **Mesh count.** Above roughly 50 repeated meshes, use `InstancedMesh` or a
  points system. The Boyle molecules (60) are the upper bound for individual
  meshes today.
- **No runtime network assets.** Do not add assets fetched from a CDN at
  runtime. If an HDR environment is required, bundle it; if `Environment` is
  used, wrap it in `Suspense` so a blocked network cannot hang the scene.
- **Lazy loading.** The registry imports the page with `lazy`; keep three.js
  imports inside the experiment page so the vendor chunk stays shared and the
  catalogue stays small.

---

## 10. Reliability

- Every `Canvas` passes `fallback={<CanvasFallback />}`. Controls and readouts
  must remain usable when WebGL is unavailable.
- No module-level mutable stores, `globalThis` caches, or state that survives
  unmount. Component state or `useMemo` only.
- Clamp every input at the model boundary. A teacher dragging fast must not
  produce `NaN`, `Infinity`, or a blank scene.
- No unhandled promise rejections. Network-dependent loads are optional
  enhancements.
- New routes are reachable from the catalogue and from the back link, and the
  back link returns to `/experiments`.

---

## 11. Accessibility

- Every input has a programmatic label (`htmlFor`/`id` or wrapping label).
- Toggle groups use `aria-pressed` on buttons inside `role="group"`. Do not use
  `role="tab"`/`tablist` unless you also implement `aria-selected` and a
  tabpanel.
- State is never signalled by colour alone. Total internal reflection, phase,
  and drag state need text or shape as well.
- Text contrast: body copy at least 4.5:1 against the panel. Muted `0.5` white on
  the dark panel is the floor for secondary text, not for instructions.
- The canvas needs a nearby text description of what it shows and what changes
  it. The hint line is the minimum; add a caption when the scene carries the
  teaching claim.
- Respect `prefers-reduced-motion` for chrome transitions; the simulation may
  keep running.

---

## 12. Definition of done

A new experiment ships only when all of these are true:

1. Physics is a pure module in `src/physics/` with tests covering the teaching
   claim and at least one boundary case.
2. Registry entry is `status: 'live'` with a lazy component; no route is written
   by hand in `App.tsx`.
3. `experiments.<id>.title`/`.summary` and the page namespace exist in all five
   locales; `npm test` passes the parity test.
4. The page uses shared chrome classes; no bespoke duplicate of back link,
   header, panel, or hint.
5. Every control changes something observable and every value is displayed with
   units.
6. At 390px wide the panel is usable, the scene is visible, and there is no
   horizontal scroll.
7. `Canvas` has a fallback; no runtime network asset is required for the scene
   to appear.
8. Lint adds no new errors; unit, locale, and end-to-end suites pass:

```bash
npm test           # Vitest: physics + locale parity
npm run test:e2e   # Playwright: catalogue, routes, readouts, phone layout
npm run build
npm run lint       # baseline: 21 pre-existing no-explicit-any errors
```

The end-to-end spec (`tests/e2e/experiments.spec.ts`) discovers experiments from
its own table. A new experiment needs one row there: its route must render an
`h1`, a panel, and a back link to `/experiments`, with zero console errors. If
the experiment has a control with a numeric readout, add an interaction test for
that readout.

9. Manual pass at 390×844, 768×1024, and 1440×900, with WebGL disabled and with
   the network throttled/blocked.

---

## 13. Review rubric

**Blocker**

- Control with no observable effect, or copy claiming behaviour the model lacks.
- Physics inline in the component, or no tests for the claim/boundary.
- Missing locale keys, hardcoded UI strings.
- Card links to a missing route; route added outside the registry.
- No WebGL fallback; runtime CDN dependency in the critical path.
- Per-frame allocation, geometry clone in render, or `globalThis` state.

**Should fix**

- Inline panel geometry that fights the responsive sheet.
- Range that excludes the teaching case.
- Unassociated labels, colour-only state.
- Duplicated hint, unused i18n keys, dead controls.

**Nice to have**

- Instancing beyond 50 meshes.
- Reduced-motion handling for chrome.
- Printable lab notes, assessment moment.

---

## Appendix: curriculum alignment (Korean middle school)

| Unit (2022 revised) | Experiments |
| --- | --- |
| 중1 물질의 상태 변화 | Water State Changes |
| 중1 기체의 성질 | Boyle's Law Piston, Charles's Law Piston |
| 중1 여러 가지 힘 / 중2 물질의 특성 | Float or Sink: Buoyancy Lab |
| 중1 지권의 변화 | Plate Tectonics Slider |
| 중2 빛과 파동 | Light Refraction Tank, Convex Lens Image Lab |
| 중2 전기와 자기 | Mini Circuit Builder |
| 중2 태양계 | Planet Orbit Sandbox |
| 중3 운동과 에너지 | Pendulum Playground |

Keep the Korean locale authoritative for curriculum wording; other locales follow
it.

## Appendix: quick reference

```bash
npm run dev        # Vite dev server
npm test           # Vitest: physics + locale parity
npm run test:e2e   # Playwright against a dev server on port 4173
npm run build      # tsc -b + vite build
npm run lint       # ESLint
```

Shared files:

| File | Purpose |
| --- | --- |
| `src/experiments/registry.ts` | catalogue metadata, lazy components, route source |
| `src/physics/{boyle,refraction,water,pendulum,orbit,circuit,tectonics,charles,buoyancy,lens}.ts` | reference physics modules |
| `src/components/CanvasFallback.tsx` | no-WebGL message for every Canvas |
| `src/i18n.ts` | copy for `en`, `ko`, `ja`, `zh`, `es` |
| `src/i18n.test.ts` | locale parity gate |
| `tests/e2e/experiments.spec.ts` | Playwright: catalogue, routes, readouts, phone layout |
| `playwright.config.ts` | e2e dev server and Chromium project |
| `src/App.css` | `.lab-*`, `.page-shell`, `.glass-panel`, card styles |
