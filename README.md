# Siraj Makeup
Next.js static storefront, live Supabase catalogue and role-protected administration. English, Arabic (RTL) and Malayalam preserve the existing red-and-gold theme. The 21 supplied products and 64 supplied images have been migrated to the independent Siraj Makeup project; its public media bucket is read-only for visitors and writable only by the verified administrator.

## Run
- Node >=20.9, `npm ci`, `npm run dev`.
- `npm run build` exports to `out/`.
- The configured public project URL and publishable key are in app/backend.js. No service-role secret is included.
- Database setup is recorded in supabase/schema.sql and catalogue-details.sql. Do not run the schema again against the already populated project.

## Administration
Visit /store/#/login, register with the authorized email hidayahcircle1@gmail.com, verify the email, sign in and open /admin/. Set the password yourself. Supabase's default email delivery has limits; configure custom SMTP before making the store publicly available for unrestricted customer registrations.

The admin dashboard supports bilingual/trilingual product text, photos, products, categories, inventory, order requests, customers with orders, newsletter and support requests. Product prices, currency, quantities, official descriptions and ingredients were not supplied; confirm them with the owner rather than making them up. Checkout submits an order request, not an online payment; confirm price, delivery and payment with the customer before fulfillment. Best-seller labels need verified sales data. Private preview is owner-only.
