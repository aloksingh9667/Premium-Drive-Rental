# Luxora Admin Dashboard — Implementation Plan

## Architecture
- Admin pages live at `/admin/*` inside `artifacts/luxora`
- Admin API routes at `/api/admin/*` inside `artifacts/api-server`
- Admin auth: `isAdmin` flag on session; stored during login
- Admin credentials: admin@luxora.com / Admin@123 (seeded)
- Admin layout: dark sidebar (LUXORA ADMIN PANEL), shared TopNav with "Go to website" link

## DB Changes
- `users.isAdmin` already exists (boolean, default false)
- Seed admin user on server start if not exists

## Admin Pages (15 sections)
1. `/admin` — Dashboard Overview (stats, revenue chart, booking status donut, top vehicles, recent bookings, recent customers)
2. `/admin/fleet` — Fleet Management (car table with CRUD, filters by brand/category/status, add-new-car modal)
3. `/admin/bookings` — Bookings Management (full booking list, status filters, payment status, export)
4. `/admin/customers` — Customers Management (user list, contact, location, spend, add customer)
5. `/admin/payments` — Payments Management (transaction list, payment method, status, refund action)
6. `/admin/analytics` — Reports & Analytics (revenue chart, donut, top locations bar, monthly comparison, insights)
7. `/admin/offers` — Offers & Coupons (offer/coupon table, add new, enable/disable)
8. `/admin/locations` — Locations Management (map view + list, add location, pickup/dropoff types)
9. `/admin/reviews` — Reviews & Ratings (review list, approve/reject, star rating)
10. `/admin/blogs` — Blogs Management (blog list, status published/draft/scheduled, add new)
11. `/admin/employees` — Employee Management (staff list, roles, status)
12. `/admin/roles` — Roles & Permissions (permission matrix per role)
13. `/admin/settings` — Admin Settings (site config, email, payment, notifications)
14. `/admin/logs` — System Logs (activity log, filter by type, user, date)
15. `/admin/email` — Email / CRM (compose and send emails to user segments)

## API Routes (artifacts/api-server/src/routes/admin.ts)
- GET  /admin/stats            — dashboard KPIs
- GET  /admin/cars             — paginated car list with filters
- POST /admin/cars             — add car
- PATCH/DELETE /admin/cars/:id — update/delete car
- GET  /admin/bookings         — paginated bookings
- PATCH /admin/bookings/:id    — update status
- GET  /admin/customers        — paginated users
- GET  /admin/customers/:id    — user detail
- GET  /admin/payments         — transaction list
- GET  /admin/analytics        — chart data
- GET  /admin/reviews          — all reviews
- PATCH /admin/reviews/:id     — approve/reject
- GET/POST/PATCH/DELETE /admin/offers — coupon CRUD
- GET/POST /admin/locations    — location CRUD
- GET  /admin/logs             — activity logs
- POST /admin/email/send       — send email to users

## Auth Changes
- Login response stores `isAdmin` in session
- Frontend redirects admin to `/admin`, regular users to `/dashboard`
- AdminRoute component guards `/admin/*`

## Status: IN PROGRESS
