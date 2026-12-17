# Lens in Pocket

A mobile photography portfolio with a Xiaomi-inspired opening visual, scroll-linked photo stories, a draggable portrait gallery, landscape films and a searchable-by-category photo archive.

## Open locally

Install Node.js, open this folder in a terminal and run:

```
node server.js
```

Then open http://localhost:4173. You can also deploy the contents as a static site. Keep the public folder alongside index.html.

## Mobile app and updates

This site is an installable web app. Deploy it over HTTPS, for example on Vercel. The included Vercel configuration runs `npm run build` to generate a new app version whenever the site or media changes. On Android, open the deployed site in Chrome and choose “Add to Home screen” or “Install app”.

After each deployment, the installed app checks for updates when opened or brought back online. The new version activates and reloads automatically. Changes to local files reach phones only after redeployment. Previously viewed content and the app shell can work offline.

For local testing, run `npm run build` followed by `npm start`. Service workers require HTTPS or localhost.

## Media

The gallery uses short, muted MP4 previews. Select a card to open the full video in the player. Landscape films have their own wide layout, including The Art of Hoysala Dynasty. The 35 supplied photographs have individual titles and captions and can be viewed in the photo archive.

The Xiaomi 15 product visual comes from [Xiaomi's official product page](https://www.mi.com/global/product/xiaomi-15/). The source is 2560 × 1297 and has been resized and cropped to a 3840 × 2160 WebP. The opening animation uses a single continuous image. The earlier creative phone visual remains in the full-bleed photo stories.

Reel previews and full videos are based on the publicly accessible Instagram reels. Some source videos have no audio track. The original Instagram link is available in each video viewer.

## Typography

The white Xiaomi 15 rear-view image is based on [this product image](https://technoperry.com/upload/iblock/a9d/lm5kspyaudak5e55t2wpnh6qrrpwmu52/2.png). The surrounding white background was removed. The entire phone is displayed using contain sizing. The Leica mark is from Xiaomi co-engineering graphic.

The reference site uses Bebas Neue for display headings and Satoshi for body text. These fonts are included locally in public/fonts.

Motion respects the operating system's reduced-motion preference. Videos are paused outside the visible gallery.
