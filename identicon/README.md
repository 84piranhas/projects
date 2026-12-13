# Identicon

Single-file web page (`index.html`, no server, no dependency) that turns words into identicons, pixel-for-pixel identical to [identicon.js 2.3.3](https://github.com/stewartlord/identicon.js) fed with the MD5 of the word (SHA-1, SHA-256 or a raw hex hash are also available).

- Several words laid out in a configurable grid (1×2, 2×2, …), optional captions.
- Colours: hash-derived (default) or fixed, white on black / black on white themes, per-identicon colours (click an identicon in the preview).
- Export the whole sheet as PNG (real size, print DPI written in the file) or SVG.

`tests/` compares the page's core with the original library (SVG string-for-string, PNG pixel-for-pixel): see `tests/README.md`.
