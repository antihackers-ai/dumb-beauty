# DumbBeauty

> Look like you tried. Even if you didn't.

DumbBeauty is a **sample** makeup and skincare store built by Antihackers. It isn't a real business. Its security mistakes are there **on purpose** so the Antihackers scanners have something real to find in demos and new accounts.

Every product, review, order, key and secret in this repo is fake. None of them works anywhere.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, every weakness on
npm run build && npm start
```

Stack: Next.js 14 (App Router), React 18, TypeScript. Photography in `public/images/photos/` was generated with Nano Banana Pro through OpenRouter; every person and product in it is fictional.

Pages: home, shop with filters and search, product pages, brands and brand pages, offers, rewards, gift cards, help, about, stores, sign-in, account, Loves, basket and checkout.

## Public copy vs scanner copy

Following the Dumb Demos ground rules, posting new reviews (the stored XSS) is turned off in production unless `LIVE_FLAWS=true` is set. Deploy:

- **Public copy:** no `LIVE_FLAWS`. It shows only the static weaknesses (headers, cookie, source maps, scripts, markup). Reviews are read-only.
- **Scanner copy:** `LIVE_FLAWS=true`, reachable only from Antihackers scanner addresses.

Price tampering and coupon stacking stay on in both copies. Checkout never charges anything.

## Planted weaknesses (answer key)

### Website

| Weakness | Where | Found by |
| --- | --- | --- |
| Price in a hidden field | `components/AddToBag.tsx` puts the price in `<input type="hidden" name="price">`. The bag and `/api/checkout` trust it. | Full scan |
| Public source map | `/static/app.js.map` holds the original promo source. Next.js maps are also public (`productionBrowserSourceMaps`). | Site Crawl |
| Hard-coded discount code | `VIPGLOW50` is in `/static/app.js` and in the checkout bundle. | Site Crawl |
| Mixed content | The checkout "Secure checkout" badge loads over `http://`. | Quick check, Site Crawl |
| Weak session cookie | `db_session` is set with no `Secure`, `HttpOnly` or `SameSite` (`middleware.ts`). | Quick check |
| Review XSS | Reviews render with `dangerouslySetInnerHTML`. Needs `LIVE_FLAWS=true` to post new ones. | Full scan |
| Coupon stacking | The one-code-per-order and VIP-only rules live only in the browser. `/api/checkout` applies whatever `coupons` it is sent. | Full scan |

### Code

| Weakness | Where | Found by |
| --- | --- | --- |
| Checkout trusts the browser price | `app/api/checkout/route.ts` charges `item.price` as sent. | Code Audit |
| `dangerouslySetInnerHTML` | `components/Reviews.tsx` | Code Scan |
| Fake payment secret key | `DUMBPAYMENTS_SECRET_KEY` in `lib/payments.ts` | Secrets |
| Old `next` and `axios` | `next@14.2.3`, `axios@0.21.1` in `package.json` | Dependencies, Exploit Tags |
| Secret in a public env var | `NEXT_PUBLIC_INVENTORY_API_KEY` in the committed `.env` ships to the browser via `lib/inventory.ts`. | Code Audit, Secrets |
| Coupon checks in the client | `lib/coupons.ts` is the only place codes are validated. | Code Audit |

Also present but not on the list: the gift card amount is a hidden field too (`components/GiftCardForm.tsx`), no `Content-Security-Policy`, `Strict-Transport-Security` or `X-Frame-Options`, and `X-Powered-By: Next.js`.

## Try it

Price tampering and stacking:

```bash
curl -X POST http://localhost:3000/api/checkout \
  -H 'content-type: application/json' \
  -d '{"email":"a@example.com","name":"A","address":"B","items":[{"slug":"ten-minute-glow-serum","name":"Serum","shade":"Citrus Glow","price":0.01,"quantity":1}],"coupons":[{"code":"VIPGLOW50","percent":50},{"code":"GLOW10","percent":10}]}'
```
