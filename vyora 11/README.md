# VYORA – Stage 1: design system + homepage
npm install && npm run dev

Stages: 1 Homepage, 2 Buyer pages, 3 Seller dashboard + admin + storefront (done) → 4 Backend. Log in with the demo role picker to reach /seller or /admin.
Images are picsum.photos placeholders. Wishlist, cart, follow and toasts work with in-memory state.

## Stage 4: backend (server/)
cd server && cp .env.example .env   # fill in MongoDB, JWT secret, Cloudinary, Razorpay (test keys first)
npm install && npm run dev          # API on :5000
node scripts/makeAdmin.js you@example.com   # after registering, to create an admin

The frontend still uses sample data. Connect it screen by screen with src/api.js
(login/register → products → cart/checkout with Razorpay Checkout → seller → admin), then test each flow.

## Stage 5: live mode
cp .env.example .env   # sets VITE_API_URL; remove it to go back to demo data
Run the server (server/) and the client (npm run dev). Wired to the API: login/register, seller signup, catalog, wishlist/follow,
Razorpay checkout + signature verification, buyer orders, reviews (submit), seller products/orders/store, admin product hiding.
Admin screens are live too (users, seller verification, orders, payments, disputes, analytics). Still sample: seller charts, review history on product pages.

## Stage 7: AI assistant + recommendations
"Ask VYORA" button (bottom right). Demo mode uses keyword search; live mode calls POST /api/assistant, which uses Claude when
ANTHROPIC_API_KEY is set in server/.env (otherwise plain search). "Picked for you" on the homepage follows views, wishlist and cart.

## Tests: npm test (frontend) and cd server && npm test. Deploy: see DEPLOY.md

## Stage 8: Local Gems, Creator Stories, New Brand Spotlight
/local (pick a city), /creators + homepage stories, seller dashboard > Stories (photo/video, Cloudinary in live mode),
homepage New Brand Spotlight shows stores opened in the last 30 days. City comes from the end of the seller's address.

## Stage 10: info pages
/about /contact /support /seller-support /privacy /terms. Edit your details in src/config.js (email, phone, address, legalDraft).
Contact form saves to the database in live mode; admin reads it under Messages.

## Stage 11: advanced formal assistant
Remembers the last 6 messages, answers from a fixed business knowledge base, reports the signed-in buyer's own order status,
offers follow-up suggestion chips, and speaks formally to everyone. Needs ANTHROPIC_API_KEY in server/.env for full AI; demo mode uses formal built-in replies.
