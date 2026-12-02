# InspiHer Tech V5.0 — Typography

## Font families

| Role | Family | Use |
|---|---|---|
| Display and body | Space Grotesk | Headings, paragraphs, navigation, buttons |
| Technical labels | DM Mono | Countdown, timeline metadata, section labels, coordinates |

Both font families are loaded from Google Fonts in `index.html`. The CSS font stacks include system fallbacks.

## Type scale

| Element | Desktop | Small screens | Weight / treatment |
|---|---:|---:|---|
| Hero title | `clamp(68px, 8.4vw, 126px)` | `clamp(66px, 15vw, 108px)` | 600, tight tracking |
| Section title | `clamp(46px, 6.2vw, 86px)` | `clamp(45px, 11vw, 72px)` | 500, tight tracking |
| Card title | `27px` | `21px` | 500 |
| Hero lead | `16px` | `14px` | 400, line-height 1.75 |
| Body copy | `14px` | `12px` | 400, line-height about 1.9 |
| Navigation and buttons | `12px` | `10–12px` | 500–600 |
| Technical labels | `8–10px` | `7–9px` | DM Mono, letter-spaced |
| Countdown digits | `40px` | `30px` | DM Mono, 500 |

## Usage

- Use Space Grotesk for readable prose and high-impact headings.
- Use DM Mono sparingly for short labels and numeric information; keep long text in Space Grotesk.
- Keep the countdown numerals visually prominent while keeping unit labels smaller.
- Preserve the tight display tracking on large headings; use normal tracking for paragraphs.
- Avoid using Neon Orchid for small body text unless contrast has been checked.
