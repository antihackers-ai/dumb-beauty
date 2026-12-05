# 💄 DumbBeauty

**A makeup and skincare store that is insecure on purpose.**

DumbBeauty looks like a polished, modern beauty retailer: five brands, a shop with filters, product pages with shades and reviews, rewards, gift cards, a basket and checkout. Underneath, it makes the mistakes real online stores make every day. It trusts prices from the page, checks discount codes only in the browser, ships its source and keys to every visitor and renders reviews as raw HTML.

It is built by [Antihackers](https://antihackers.ai) as a safe target for security scanners, demos and learning.

> DumbBeauty is not a real store. There are no real orders, payments or products. Every customer, review, key and password in this repo is made up, none of the keys works anywhere, and every person and product in the photos was generated.

## What it looks like

<table>
  <tr>
    <td width="50%"><img src="docs/screenshot-home.jpg" alt="The DumbBeauty homepage with a campaign photo"><br><b>Homepage.</b> Campaign shots, bestsellers and five brands nobody has heard of.</td>
    <td width="50%"><img src="docs/screenshot-shop.jpg" alt="The shop page with filters and a product grid"><br><b>Shop.</b> Filters, sorting and search, like any big beauty retailer.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshot-product.jpg" alt="A product page for a lip oil"><br><b>Product page.</b> The price sits in a hidden form field, and the basket believes whatever it says.</td>
    <td width="50%"><img src="docs/screenshot-checkout.jpg" alt="Checkout with a total of three cents"><br><b>Checkout.</b> A $38 serum and two lip oils for three cents.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshot-brand.jpg" alt="The LATE AGAIN brand page"><br><b>Brand pages.</b> Every brand gets a campaign and a shelf.</td>
    <td width="50%"><img src="docs/screenshot-rewards.jpg" alt="The Dumb Perks rewards page"><br><b>Dumb Perks.</b> Rewards for doing the bare minimum.</td>
  </tr>
</table>

## Why it exists

Security tools are easy to judge when you know what they should find. DumbBeauty gives you that: a realistic store with a published list of every planted problem.

- **If you run an online store:** this is what "we got hacked" usually looks like. Not a movie scene, just a price the browser was trusted to send, or a VIP code sitting in a script. See what a scan of DumbBeauty reports, then scan your own store.
- **If you build websites:** every issue here is a pattern worth recognizing in your own code. Each one is small and easy to read.
- **If you work in security:** use it as a known-answer target to test a scanner, a workflow or a new hire. [PLANTED.md](PLANTED.md) is the answer key.

The name is a nod to Nathan Fielder's Dumb Starbucks: put "Dumb" in front, and nobody mistakes it for the real thing.

## What's wrong with it

18 planted issues, all listed in [PLANTED.md](PLANTED.md). A few favorites:

| Try this | What happens |
|---|---|
| On a product page, change the hidden `price` field to `0.01`, then check out | The order goes through for a cent |
| Open `/static/app.js.map` | The original promo script, with the VIP-only code `VIPGLOW50` and a note not to share it |
| Enter `VIPGLOW50` at checkout | The page says it's for VIP members only, but `/api/checkout` accepts it from anyone |
| Send `/api/checkout` two coupon codes | Both apply, though the page allows only one per order |
| Search the JavaScript bundle for `inv_live_` | The inventory service key, shipped to every visitor |
| Post a review containing `<img src=x onerror=alert(1)>` | It runs for everyone who opens the product (scanner copy only) |
| Look at the `db_session` cookie | No `HttpOnly`, `Secure` or `SameSite` |

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. For a production build, run `npm run build && npm start`.

**Public and scanner copies.** Posting new reviews, which is the stored script injection, only works when the environment variable `LIVE_FLAWS=true` is set or in development. A production build without it keeps reviews read-only, so the public copy shows only passive weaknesses. The scanner copy sets `LIVE_FLAWS=true` and should be reachable only from scanner addresses. Price tampering and coupon stacking stay on in both, since checkout never charges anything.

## How it's built

| Path | What's there |
|---|---|
| `app/` | The pages (Next.js 14 App Router) and the API routes in `app/api/` for checkout, reviews and stock |
| `components/` | The header, basket, product buy box, reviews, gift card form and other pieces |
| `lib/` | Products and brands, reviews, coupon rules, the fake payments client and the inventory client |
| `middleware.ts` | Sets the session cookie |
| `public/static/` | A legacy promo script and its source map |
| `public/images/photos/` | Product, campaign and editorial photos, all generated |
| `docs/` | The screenshots used in this README |
| `PLANTED.md` | Every planted issue and how to see it |

The basket, Loves and "account" live in your browser's storage. Nothing you type is sent anywhere real, and checkout never charges a card.

## Ground rules

- **Scan it, break it, learn from it.** That's what it's for. The live demo site is fair game for scanners and manual testing.
- **Don't reuse the weaknesses.** Nothing here is a pattern to copy into a real site.
- **Found a real problem?** If you find something that affects real people or systems, and not just the planted issues, tell us at [antihackers.ai](https://antihackers.ai).

## About Antihackers

[Antihackers](https://antihackers.ai) puts AI hackers to work on your side. They attack your websites, apps, APIs and code the way a real hacker would, find the weak spots first, and explain each one in plain words with how to fix it. DumbBeauty is one of a family of "Dumb" sample businesses we built to show what they find.

**Want to know what they would find on yours? [Point our AI hackers at your own site](https://antihackers.ai) before someone else does.**
