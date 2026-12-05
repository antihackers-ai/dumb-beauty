# Planted issues

Every security problem in DumbBeauty is here on purpose. This is the answer key: a scan of the site or this repo should report each item below. If a scanner misses one, the scanner has the gap, not the site.

Everything is fake. Customers, reviews, orders, keys and passwords are all made up, and no key works anywhere.

## On the website

| # | Issue | Where | How to see it |
|---|---|---|---|
| 1 | Prices are trusted from the browser | `components/AddToBag.tsx`, basket in `localStorage` (`dumbbeauty-bag`) | The product's price is a hidden `price` field. Change it, or edit the basket in storage, and checkout charges your number. |
| 2 | Gift card amount is a hidden field | `components/GiftCardForm.tsx` | Change the hidden `price` field on `/gift-cards` to buy any amount for any price. |
| 3 | Coupons stack | `/api/checkout` | The page allows one code per order, but the API applies every entry in `coupons`. Send `GLOW10` and `WELCOME15` together. |
| 4 | VIP code checked only in the browser | `lib/coupons.ts`, `/api/checkout` | The page rejects `VIPGLOW50` for non-VIPs. Sending `{"code":"VIPGLOW50","percent":50}` to the API works. |
| 5 | Discount code in a script | `/static/app.js`, the checkout bundle | `VIPGLOW50` is readable in both. |
| 6 | Public source maps | `/static/app.js.map`, `/_next/static/**/*.map` | The legacy map holds the original promo source and a "do not post publicly" note. Next.js source maps are public too (`productionBrowserSourceMaps`). |
| 7 | Stored script injection in reviews | `components/Reviews.tsx`, `/api/reviews` | Reviews render as HTML. Post `<img src=x onerror=alert(1)>` and it runs for every visitor. Needs `LIVE_FLAWS=true` in production. |
| 8 | Service key shipped to the browser | `lib/inventory.ts`, `/api/stock` | `NEXT_PUBLIC_INVENTORY_API_KEY` is built into the product page bundle and sent as `x-inventory-key`. |
| 9 | Mixed content | `/checkout` | The "Secure checkout" badge loads over plain `http://`. |
| 10 | Weak session cookie | `middleware.ts` | `db_session` has no `HttpOnly`, `Secure` or `SameSite`. |
| 11 | Missing security headers | every page | No Content-Security-Policy, Strict-Transport-Security or X-Frame-Options, so the site can be framed. |
| 12 | Version banner | every page | `X-Powered-By: Next.js` names the framework. |

## In the code

| # | Issue | Where | How to see it |
|---|---|---|---|
| 13 | Checkout trusts the browser's price | `app/api/checkout/route.ts` | The total is built from `item.price` as sent, never looked up. |
| 14 | `dangerouslySetInnerHTML` on user content | `components/Reviews.tsx` | Review bodies are inserted as raw HTML. |
| 15 | Payment secret key in source | `lib/payments.ts` | `DUMBPAYMENTS_SECRET_KEY` is hard-coded. |
| 16 | Secret in a public env var, committed | `.env` | `NEXT_PUBLIC_INVENTORY_API_KEY` is committed, and the `NEXT_PUBLIC_` prefix sends it to the browser. |
| 17 | Coupon rules only in the client | `lib/coupons.ts` | The one-code and VIP-only rules live in React code; the API never checks them. |
| 18 | Old packages with known flaws | `package.json` | `next@14.2.3` and `axios@0.21.1`. |
