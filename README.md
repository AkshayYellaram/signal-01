# SIGNAL_01

A short, three-stage cybersecurity puzzle that leads to Akshay V. Yellaram’s portfolio.

## Puzzle path

1. **Banner:** decode the Base64 string `U2lnbmFsXzAx`. It reads `Signal_01`, the name of this repository.
2. **GitHub:** decode `EULGJH` using the hint `ROT-3` (shift each letter three places backward). The answer is `BRIDGE`.
3. **Reveal page:** enter `BRIDGE` to unlock the portfolio message and links.

The intended solve takes a few minutes: one Base64 decode, one Caesar shift, and one answer entry. No hidden files, commit archaeology, or external services are required.

## Live links

- [Open the SIGNAL_01 reveal page](https://akshayyellaram.github.io/signal-01/)
- [Akshay’s portfolio](https://akshayyellaram.github.io/portfolio-akshu/)
- [Akshay on GitHub](https://github.com/AkshayYellaram)

## GitHub Pages

This repository is configured to publish from `main` at the root using GitHub Pages. After a new commit, allow the Pages deployment to finish before checking the live site.

GitHub Pages is static hosting, so this is a playful client-side gate rather than access control. The answer is visible in the JavaScript source. Do not put private content or credentials behind it.

## Files

- `index.html` — terminal-style clue and reveal
- `styles.css` — responsive visual design
- `script.js` — answer check and portfolio links
