# SIGNAL_01

A small, three-stage portfolio puzzle. The banner points to this repository; the repository points to the unlock word; the page reveals the portfolio.

## Puzzle path

1. **Banner:** decode `U2lnbmFsXzAx` from Base64. It reads `Signal_01`, the repository name.
2. **GitHub:** open `signal-01` and read the cipher below. The hint `ROT-3` means shift each letter three places backward in the alphabet. `EULGJH` becomes `BRIDGE`.
3. **Reveal page:** enter `BRIDGE` at the published GitHub Pages URL to see the welcome and portfolio links.

```text
EULGJH
```

The intended solve is a few minutes: one Base64 decode, one Caesar shift, one answer entry. No hidden files, commit archaeology, or external services are required.

## Publish with GitHub Pages

1. Create a public GitHub repository named `signal-01` and add these files at its root.
2. In **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
3. Update `PORTFOLIO_URL` in `script.js` to the portfolio URL before publishing. Update the GitHub URL too if the repository is under a different account.
4. Add `index.html`, `styles.css`, and `script.js` as the LinkedIn banner link destination or link the banner to the repository.

GitHub Pages is static hosting, so this is a playful client-side gate, not access control. The unlock word is visible in the JavaScript source. Do not put private content or credentials behind it.

## Files

- `index.html` — terminal-style clue and reveal
- `styles.css` — responsive visual design
- `script.js` — answer check and reveal links

