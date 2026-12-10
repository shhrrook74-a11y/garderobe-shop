# Garderobe — editorial fashion storefront

A hand-built, fully responsive multi-page storefront inspired by the **Garderobe**
fashion demo’s look and feel: dark announcement bar, mono-type navigation, oversized
editorial hero, shop with filters, product detail pages, category band, founder quote,
journal, newsletter, final sale and footer.

The implementation is original HTML/CSS/JS. No theme code, CSS or photography from the
original demo was copied. The mood is matched with free-license Unsplash photography
(see credits below).

**Live demo:** <https://shhrrook74-a11y.github.io/garderobe-shop/>

---

## MaxP Theme Marketplace package

The same storefront is packaged as a MaxP marketplace theme:

- **`theme-community-garderobe.json`** — validated against the MaxP theme validator:
  **100/100**, 14 pages, 40 sections, no errors or warnings.
- **`theme-community-garderobe-1.0.0.zip`** — the JSON + a 1600×1000 preview image,
  ready to upload from the theme developer dashboard.
- **Preview:** [theme-preview.png](https://shhrrook74-a11y.github.io/garderobe-shop/assets/img/theme-preview.png)
- **Theme ID:** `community-garderobe` — kept as a community release so it does not
  collide with any internal `tpl-…` theme.

The package uses the platform’s supported sections and variants:
`hero-banner` (boutique-muse), `features-bar` (trust-strip), `featured-products` /
`product-grid` (editorial-card), `featured-collections` (editorial-categories),
`offer-bento` (editorial-columns), `newsletter` (editorial-strip), plus the standard
shop, product, cart and checkout sections. It is LTR / English, uses the Garderobe
palette and mono headings, and pulls its content images from this site so the JSON is
self-contained.

To publish it: open **Theme Developer → Add theme**, upload the JSON or ZIP, check the
preview, submit for review, then publish/apply it from the marketplace. No code changes
to the storefront are required.

---


## Pages

| File | Page |
| --- | --- |
| `index.html` | Home / campaign landing |
| `products.html` | Shop archive with category + price filters, sorting and top-rated sidebar |
| `product.html?id=…` | Dynamic product detail (gallery, sizes, related pieces) |
| `about.html` | Studio story, team, testimonial and seasonal edit |
| `services.html` | Styling, cloth assortment, fittings and care |
| `news.html` | Journal archive with “load more” |
| `contact.html` | Contact form, studio details and arrivals |

Product detail is shared: `product.html?id=tee`, `?id=cap`, `?id=watch`, etc.
Unknown IDs fall back to the Black T-shirt.

---

## Run it

Open `index.html` in a browser. Everything works offline — the fonts are embedded in the
CSS, so there is no Google Fonts dependency.

For a production-like local preview:

```powershell
python -m http.server 8765
```

Then visit <http://127.0.0.1:8765/>.

---

## What works

- Sticky header that shrinks on scroll, centred mono navigation and the “More” dropdown
- Off-canvas mobile menu with scroll lock, Escape / backdrop close and focus return
- Full-screen search with live product filtering; results scroll to a matching card or
  open that product’s detail page
- Shopping bag with add / increase / decrease / remove, persisted to `localStorage`,
  live count badges, subtotal and a demo checkout across all pages
- Product cards link to detail pages; detail pages update title, price, rating, gallery
  crops, sizes, description, details and related products from a shared catalogue
- Shop filters: category, dual-handle price range, sort and live result count
- Contact form with client-side validation and a success state
- Journal “load more” and newsletter validation / success state
- Scroll-reveal animations with `prefers-reduced-motion` support
- Responsive layouts for desktop, tablet and phones
- Semantic landmarks, visible focus states, skip link and ARIA labels

---

## Files

```
index.html                  home
products.html               shop archive
product.html                product detail template (?id=)
about.html                  studio
services.html               services
news.html                   journal
contact.html                contact

assets/css/main.css         design system, layout, responsive rules, page patterns
assets/js/main.js           shared catalogue, cart, search, overlays, newsletter, reveals
assets/js/shop.js           category / price filtering + sorting
assets/js/product.js        product detail rendering from ?id=
assets/js/news.js           progressive journal archive
assets/js/contact.js        contact form validation + success state
assets/img/                 optimized photography
assets/fonts/               IBM Plex Mono + Mrs Saint Delafield (woff2 sources)
assets/favicon.svg          bag monogram favicon
.nojekyll                   GitHub Pages marker
```

### Customize

- **Palette / type / spacing** — the `:root` block at the top of `assets/css/main.css`
  (`--red`, `--ink`, `--mist`, `--section-y`, `--container`…).
- **Catalogue** — `SITE_PRODUCTS` at the top of `assets/js/main.js` powers search, the cart
  and the product detail page. Shop cards are static HTML and carry
  `data-category` / `data-price` / `data-name` for filtering.
- **Images** — 4:5-ish product shots work best in the grid; the sale cards use square crops.

---

## Photography credits

All photos are from [Unsplash](https://unsplash.com) under the
[Unsplash License](https://unsplash.com/license) (free for commercial and non-commercial
use, no attribution required — credit is given here as good practice).

| Use | Photo |
| --- | --- |
| Hero | [person wearing grey knit sweater](https://unsplash.com/photos/mU88MlEFcoU) |
| Snapback cap | [white baseball cap on a gray background](https://unsplash.com/photos/ozdzzeBu4Go) |
| Washed cap | [gray baseball cap on white surface](https://unsplash.com/photos/2loKxdi6Hmo) |
| Court sneaker | [white and black sneaker](https://unsplash.com/photos/XZ3EmAIWuz0) |
| Black tee | [black crew-neck t-shirt](https://unsplash.com/photos/6Nub980bI3I) |
| Sunglasses | [black framed sunglasses](https://unsplash.com/photos/lSl94SZHRgA) |
| Watch | [Fossil chronograph watch](https://unsplash.com/photos/4R_WEmhx8og) |
| Colour sneakers | [pastel sneakers on a geometric surface](https://unsplash.com/photos/jvoZ-Aux9aw) |
| Stonewall sneakers | [a pair of white shoes](https://unsplash.com/photos/ksrsdzqxCPg) |
| Jackets | [man in a brown leather jacket](https://unsplash.com/photos/bE6OvxczIc8) |
| Sweaters | [woman in a cream sweater and hat](https://unsplash.com/photos/BqvCQjoxMHw) |
| Bag / accessories | [blue leather bag flat lay](https://unsplash.com/photos/sOBmw-2o8GU) |
| Founder portrait | [woman in a red coat](https://unsplash.com/photos/_0cG2cgnZcY) |
| Newsletter | [two women shopping](https://unsplash.com/photos/wKHHdtHuesY) |
| Journal — leather | [brown leather jacket on a hook](https://unsplash.com/photos/3OFBcQQTN64) |
| Journal — knitwear | [stack of sweaters on a chair](https://unsplash.com/photos/jrQv0161nNM) |
| Journal — accessories | [sunglasses in warm light](https://unsplash.com/photos/_hwL-LeytRc) |

**Fonts:** [IBM Plex Mono](https://github.com/IBM/plex) and
[Mrs Saint Delafield](https://fonts.google.com/specimen/Mrs+Saint+Delafield),
both under the SIL Open Font License.

---

## Disclaimer

This is an independent design study inspired by a publicly available fashion demo.
It is not affiliated with, endorsed by, or built from the code or assets of
CreativeThemes / Blocksy. For a live shop, replace the demo photography and content with
your own brand assets.
