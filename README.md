# The Bandway website

Website for The Bandway, a gospel band from The Hague. Design: concept 1, "On stage".

Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening the files directly also works, except for `404.html`.

## Structure

| Path | What it is |
| --- | --- |
| `index.html`, `events.html`, `about.html`, `booking.html` | English pages (main language) |
| `nl/` | The same pages in Dutch |
| `404.html` | Error page. Its links start at `/`, so it needs a root domain |
| `css/style.css` | All styles. Colours and fonts are at the top in `:root` |
| `js/main.js` | Menu, back-to-top button, video shelf, scroll motion and form checks |
| `img/`, `fonts/` | Images, logo and self-hosted fonts |

Every text exists in English and Dutch, so change both.

## Still to do before launch

Search the code for `class="ph"` to find every placeholder box.

- [ ] Confirm the name: The Bandway (text) or The Band Way (logo)
- [ ] Real band photos. The hero uses three layers: photo, title, cut-out of the person
- [ ] Live video, music links and behind-the-scenes footage
- [ ] Next event, with date, time, address and ticket link
- [ ] Real quote from a church or guest, with permission
- [ ] Photo and role of both founders
- [ ] Starting price for celebrations, or remove that box
- [ ] Band checks the booking steps and the comparison table
- [ ] Remove the concept line in the footer
- [ ] Connect the booking form. It checks the fields but **sends nothing yet**. Add server-side checks and spam protection (the hidden `web` field is a honeypot)
- [ ] Privacy page, linked in the footer
- [ ] Domain: add canonical tags, full `hreflang` URLs, a sitemap and a share image
- [ ] Allow search engines: remove the `noindex` tag from every page and change `robots.txt`

## Credits

- Placeholder photo: Jacob Bentzinger, Unsplash License
- Fonts: Anton, Montserrat and Mrs Saint Delafield, SIL Open Font License
