# Fotimaxon Diamond — Contact Hub

A standalone, responsive luxury contact page for Fotimaxon Diamond. This repository is separate from the existing `FotimaxonDiamond` store and its Replit project.

## Contact destinations
- Telegram channel: https://t.me/fotimaxondiamond
- Telegram administrator: https://t.me/fotimaxon_gold
- Official website: https://fotimaxondiamond.uz/
- Instagram and two phone numbers are left disabled until confirmed.

## Configure contacts
Edit `contacts.js` and set:
- `instagram`: full Instagram profile URL
- `phones`: two international-format phone numbers, e.g. `+998901234567`

The page automatically creates clickable Instagram and `tel:` links.

## GitHub Pages
In repository **Settings → Pages**, choose **GitHub Actions** as the build and deployment source. The included workflow publishes the root of the repository on every push to `main`.

This is plain HTML, CSS and JavaScript. No build command or backend is required.