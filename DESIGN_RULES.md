# Plannora — Design Rules for AI Agents

These rules apply to every file you create or modify in this project.
Read and follow all sections before writing any code.

---

## 1. Color System — No Hardcoded Colors

**Never** use raw hex values, `rgb()`, or named CSS colors in JSX classNames or inline styles.

The project defines four semantic color tokens in `app/globals.css`:

| Token        | Tailwind class    | Usage                              |
| ------------ | ----------------- | ---------------------------------- |
| `terracotta` | `bg-terracotta`   | Primary actions, accents, progress |
| `warm-sand`  | `bg-warm-sand`    | Page background, card surfaces     |
| `charcoal`   | `text-charcoal`   | Primary text, dark buttons         |
| `muted-clay` | `text-muted-clay` | Borders, secondary text, labels    |

### Rules

- Use Tailwind classes with these tokens: `bg-terracotta`, `text-warm-sand`, `border-muted-clay/30`, etc.
- Opacity modifiers are fine: `bg-terracotta/10`, `border-muted-clay/35`.
- The only exception is `bg-white` for text inputs where a pure white background is needed.
- For gradients and shadows that must use `rgba()`, reference the existing pattern in `planner-dashboard.tsx` and do not invent new hex values.
- **Do not** add new color variables to `globals.css` without discussing with the project owner.

---

## 2. Component Splitting — Reuse Before Creating

Before writing any UI, check the existing components in `components/`:

```
components/
  ui/
    Button.tsx       — all clickable buttons
    ProgressBar.tsx  — any progress bar
    Badge.tsx        — pills, tags, count chips
    Select.tsx       — all <select> dropdowns
    Input.tsx        — all text inputs
  layout/
    BackgroundBlobs.tsx   — decorative background blobs
    DashboardHeader.tsx   — top header bar
  dashboard/
    StatsBar.tsx          — total/completed/progress stat cards
    TaskComposer.tsx      — add-task form
    SubjectFilter.tsx     — subject filter pills
  planner/
    WeeklyBoard.tsx       — full week grid
    DayColumn.tsx         — single day column
    TaskCard.tsx          — single task row
```

### Rules

- **Always** use `<Button />`, `<Select />`, `<Input />`, `<Badge />`, and `<ProgressBar />` instead of raw `<button>`, `<select>`, `<input>`, or custom inline progress implementations.
- If a new component is needed, create it under the correct subfolder (`ui/`, `layout/`, `dashboard/`, or `planner/`) and document its props with a comment at the top.
- Keep components small and focused. A component should do one thing.
- Extract logic (API calls, state) into the hooks in `hooks/` rather than embedding it in components.

---

## 3. Animations & Transitions — Everything Moves

Every visible UI element must have intentional motion. There are no static pop-ins.

### Entry animations (mount)

Use the `animate-rise-in` utility class (defined in `globals.css`) for every card, section, and panel that appears on screen.

```tsx
// correct
<div className="animate-rise-in">...</div>

// stagger siblings using animation-delay
<div className="animate-rise-in [animation-delay:0.08s]">...</div>
<div className="animate-rise-in [animation-delay:0.16s]">...</div>
```

### Show / hide (conditional rendering)

Do **not** use abrupt `{condition ? <Component /> : null}` without an exit animation.

Use one of these patterns:

1. **CSS max-height collapse** — for content that slides open/closed:

   ```tsx
   <div
     className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
       isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
     }`}
   >
     {children}
   </div>
   ```

2. **Opacity + translate fade** — for modals, toasts, overlays:
   ```tsx
   <div
     className={`transition-all duration-200 ${
       isVisible
         ? "opacity-100 translate-y-0"
         : "opacity-0 translate-y-2 pointer-events-none"
     }`}
   >
     {children}
   </div>
   ```

### Interactive states

Every interactive element must have a visual response:

| Element           | Required transition                                                     |
| ----------------- | ----------------------------------------------------------------------- |
| Button (primary)  | `transition-all duration-200 hover:-translate-y-0.5`                    |
| Button (ghost)    | `transition-colors hover:bg-charcoal hover:text-warm-sand`              |
| Task card         | `transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[...]` |
| Select / Input    | `transition-colors focus:border-terracotta`                             |
| Subject pills     | `transition-colors` on border and background                            |
| Progress bar fill | `transition-[width] duration-500`                                       |
| Drag active       | `opacity-75` + `cursor-grabbing`                                        |
| Drop target       | `ring-2 ring-terracotta/30 border-terracotta`                           |

### Background blobs

The `<BackgroundBlobs />` component uses `animate-float-soft` (defined in `globals.css`).
Do not remove this component or its animation.

---

## 4. Mobile-First Layout

This app must work well on phones. Every layout decision starts from mobile.

### Rules

- Use `grid-cols-1` as the base, then `md:grid-cols-2`, then `xl:grid-cols-3` for wider screens.
- Use `flex-col` as the base, switch to `flex-row md:items-center` on medium screens.
- Minimum tap target size: `44px × 44px` (use `py-2.5 px-4` at minimum on buttons).
- Avoid `overflow-hidden` on containers that contain interactive children unless intentional.
- Text sizes: use `text-sm` for body, `text-xs` for labels, `text-lg`/`text-xl` for section headings, `text-3xl`/`text-4xl` for the page title (scale with `md:` prefix).
- All modals, drawers, or overlays must occupy the full screen width on mobile.
- Use `w-full` on form elements inside grid rows so they don't overflow on small screens.
- Test every layout at 375px width (iPhone SE baseline).

---

## 5. Spacing & Shape Conventions

Keep the visual language consistent with the rest of the app.

| Element           | Border radius                             |
| ----------------- | ----------------------------------------- |
| Page cards/panels | `rounded-[32px]` or `rounded-[28px]`      |
| Buttons           | `rounded-2xl` or `rounded-full` for pills |
| Inputs / Selects  | `rounded-2xl`                             |
| Task cards        | `rounded-2xl`                             |
| Progress bars     | `rounded-full`                            |
| Stat cards        | `rounded-2xl`                             |

- Card shadows: `shadow-[0_10px_24px_rgba(30,28,26,0.08)]` (light) or `shadow-[0_16px_44px_rgba(30,28,26,0.09)]` (emphasis). Match the shadow color to `charcoal` (`#1e1c1a`).
- Card borders: `border border-muted-clay/35` as the default.
- Inner spacing: `p-4` for small cards, `p-5` or `p-6` for section panels.
- Gap between grid items: `gap-4`.

---

## 6. Typography

- Font weight scale: `font-black` for page title, `font-extrabold` for section/day headings, `font-bold` for card headings and labels, `font-semibold` for buttons and stats, normal weight for body text.
- Labels above data: `text-xs font-semibold uppercase tracking-wide text-charcoal/70`.
- App branding line: `text-xs font-bold tracking-[0.16em] text-muted-clay` uppercase.
- Do not change font sizes for existing elements without a clear reason.

---

## 7. State Feedback

The UI must always communicate what is happening.

- **Loading**: Show a text indicator (`Loading your planner...`) or a skeleton. Never render an empty layout silently.
- **Saving/syncing**: Show `Syncing changes...` in `text-xs font-semibold uppercase tracking-wide text-muted-clay`.
- **Errors**: Render inside a `rounded-2xl bg-terracotta/10 px-4 py-3 text-sm font-medium text-muted-clay animate-rise-in` container. Clear the error when the next action succeeds.
- **Empty states**: Use a dashed border placeholder (`border-dashed border-muted-clay/45`) with helpful text, not a blank space.

---

## 8. Code Quality Rules

- All components must be typed with explicit TypeScript props interfaces or types.
- Do not use `any` types.
- Async event handlers must be wrapped in `void` when used as React event props (e.g., `onClick={() => void handleClick()}`).
- Do not inline complex logic in JSX — extract it into named variables or hooks.
- Keep each file focused: one component per file, one hook per file.
- No inline `style={{}}` attributes except for dynamic values that cannot be expressed as Tailwind classes (e.g., `style={{ width: `${value}%` }}`).
