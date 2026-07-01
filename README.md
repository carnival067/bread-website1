# BreadCo Website

Premium static website rebuild for BreadCo, a family-owned wholesale bakery in Springvale, Victoria.

## Preview

Open `index.html` in a browser, or run a local static server:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Structure

- `index.html` - homepage
- `about.html` - brand story
- `products.html` - searchable, filterable product catalogue
- `wholesale.html` - wholesale conversion page and inquiry form
- `catering.html` - catering and food-service supply page
- `gallery.html` - gallery with lightbox
- `faq.html` - FAQ accordion page
- `contact.html` - contact details, map, and inquiry form
- `assets/js/products.js` - structured product catalogue data
- `assets/js/main.js` - shared components and interactions
- `assets/css/styles.css` - responsive design system

Forms use `mailto:` so they open the visitor's email app with the inquiry details. Connect them to a backend or form service before production if server-side form handling is required.
