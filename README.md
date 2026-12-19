# WASH PARK TATAOUINE — Social Links Hub

Static bilingual (**FR / AR RTL**) links page for **WASH PARK TATAOUINE** with a layered HTML5 canvas snow animation.

## Links
- **WhatsApp**
- **Facebook**
- **Instagram**
- **Official Website** — https://washpark-tataouine.vercel.app/
- **Google Maps** — Hay El Mahrajen, Tataouine

## Configure Social Links
Edit `SITE_CONFIG` at the top of `app.js`:

```js
const SITE_CONFIG = {
  socialName: 'WASH PARK TATAOUINE',
  websiteUrl: 'https://washpark-tataouine.vercel.app/',
  whatsappNumber: '', // e.g. '216XXXXXXXX'
  facebookUrl: '',    // e.g. 'https://www.facebook.com/yourpage'
  instagramUrl: '',   // e.g. 'https://www.instagram.com/yourprofile'
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=32.9297,10.4518',
};
```

## Deploy to Vercel
Import this repository in Vercel with default static settings (no build command or output directory required).
