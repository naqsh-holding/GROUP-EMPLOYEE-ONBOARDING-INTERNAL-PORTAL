# Design system

The visual direction follows the Linear moodboard: near-black surfaces, quiet borders, strong typography, and restrained accent colour.

## Characteristics

- Dark-first enterprise interface
- Generous whitespace and large page titles
- Subtle 1px borders instead of heavy shadows
- White primary buttons on dark backgrounds
- Indigo accent used only for focus, progress, and charts
- Same language for login, onboarding, portal, and admin

## Colour tokens

| Token | Value | Use |
| --- | --- | --- |
| Background | `#08090A` | App canvas |
| Card | `#111213` | Panels and forms |
| Foreground | `#F7F8F8` | Primary text |
| Muted | `#8A8F98` | Secondary text |
| Border | `rgb(255 255 255 / 8%)` | Hairlines |
| Brand | `#5E6AD2` | Focus and progress |

## Typography

- English: IBM Plex Sans
- Arabic: IBM Plex Sans Arabic
- Mono: IBM Plex Mono

## Layout

- Login and onboarding are full-screen and centred or editorially wide
- Portal and admin use a 256px sidebar on desktop and a sheet menu on smaller screens
- Cards use 12px radius and low-contrast rings
- RTL flips layout with logical CSS properties (`border-e`, `start`, `end`)

## Adaptation from the moodboard

The references are product and marketing screens from a software company. This portal adapts that language to employee onboarding:

- Marketing-scale headlines for welcome and completion
- Product-style sidebar for the permanent employee workspace
- Dense but calm admin tables and module navigation
- No marketing gradients, testimonial carousels, or decorative illustration systems
