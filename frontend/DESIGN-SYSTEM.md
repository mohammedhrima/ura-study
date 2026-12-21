# Study design system

Study is a quiet local assistant. Every screen uses the same tokens and the same pieces.

## Foundations

All values live in `src/styles/tokens.css`. Pages and components use tokens. Hex colors and one-off control sizes stay in that file.

| Token | Use |
| --- | --- |
| `--background`, `--card`, `--surface-subtle` | Page, block, quiet fill |
| `--foreground`, `--muted-foreground` | Body and secondary text |
| `--primary`, `--primary-hover`, `--primary-foreground` | The main action |
| `--border`, `--input`, `--ring` | Lines, fields, focus |
| `--error` | A failed send or sign-in |
| `--space-1` … `--space-6` | 4 / 8 / 12 / 16 / 20 / 24 px |
| `--radius-md`, `--radius-lg` | Controls and cards |
| `--control-h` | Every button and field |

Type: Fraunces for titles, Outfit for the rest.

## Component ladder

```
tokens.css
  └─ atoms       Button, ButtonLink, Input, Textarea, Card, Mark
      └─ molecules  Segmented, Callout, EmptyState, Composer, MessageNote
          └─ organisms  AuthCard, ChatRail, ChatThread
              └─ templates  AppLayout
                  └─ pages
```

Source: `src/_components/{atoms,molecules,organisms,templates}`.

- `Button` has `solid`, `outline`, and `ghost`. The solid button is the one action on a block.
- `Input` and `Textarea` share the field look.
- A page imports these pieces. It does not restyle a button.
- Each page and the layout keep their logic in `hooks.ts`. Queries, mutations, session, and navigation stay there. The `page.tsx` file only renders.
