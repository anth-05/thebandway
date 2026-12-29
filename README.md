# The Bandway website

Website for The Bandway, a gospel band from The Hague. Design: concept 1, "On stage".

Plain HTML, CSS and JavaScript. There is nothing to install.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Hosting (Render static site)

- Build command: `sh build.sh`
- Publish directory: `dist`

Every push to `main` goes live. `build.sh` copies only the website files, so this README stays private.

## Launch

`python3 launch.py https://www.example.nl` puts the real domain in every tag, the sitemap and `robots.txt`, and removes `noindex` so search engines can list the site. Run it once, when the placeholders are gone.

## Structure

| Path | What it is |
| --- | --- |
| `index.html`, `events.html`, `about.html`, `booking.html` | English pages (main language) |
| `nl/` | The same pages in Dutch |
| `404.html` | Error page. Its links start at `/`, so it needs a root domain |
| `css/style.css` | All styles. Colours and fonts are at the top in `:root` |
| `js/main.js` | Menu, back-to-top button, video shelf, scroll motion and form checks |
| `img/`, `fonts/` | Images, logo, icons, share images and self-hosted fonts |
| `sitemap.xml`, `robots.txt`, `site.webmanifest` | For search engines and phones. Add new pages to the sitemap |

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
- [ ] Connect the domain in Render, then run `launch.py` (see Launch)
- [ ] Add the site to Google Search Console and submit `sitemap.xml`

## Credits

- Placeholder photo: Jacob Bentzinger, Unsplash License
- Fonts: Anton, Montserrat and Mrs Saint Delafield, SIL Open Font License
