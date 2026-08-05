Luxora Admin Dashboard — Complete Build Plan
Overview
Build a full-featured admin panel at /admin/* for Luxora. When an admin user logs in, they're redirected to /admin. Admin users can also navigate back to the public site.

Reference Images Summary
image_1: Dashboard Overview (stats, revenue chart, booking status pie, top vehicles, recent bookings, recent customers, revenue by category)
image_2 left: Fleet Management (Cars list with brand/category/year/price/status/actions); Bookings Management (full table with customer, car, pickup/dropoff, dates, amount, status, payment, actions)
image_2 right: Customers Management (stats, table with name/email/phone/city/joined/status/bookings/spent/actions)
image_3 left: Payments Management (transaction table with TxID, BookingID, customer, amount, method, status, date/time)
image_3 right: Reports & Analytics (revenue line chart, bookings by status pie, revenue by category donut, top performing locations bar, monthly comparison bar, AI insights)
image_4 left: Offers & Coupons management (table with name, type, discount, validity, usage, status, actions)
image_4 right: Locations Management (map + list of pickup/dropoff locations)
image_5 left: Reviews & Ratings (reviewer, booking ID, car details, rating stars, review text, date, status, actions)
image_5 right: Blogs Management (list with title, category, author, status, published date, views, actions)
image_6 left: Another Payments view (with 5 stat cards including pending payments)
image_6 right: Fleet Management detailed (Total Cars 156, Available 68, Booked 72, Maintenance 16, Inactive 8)
image_7 left: Customers Management (more columns: phone, city, joined, status, bookings, total spent)
image_7 right: Fleet Management with reg numbers, fuel type, daily price, status
image_8 left: Roles Management (list of roles with description, users assigned, status, actions)
image_8 right: Permissions Management (matrix: Module vs View/Create/Edit/Delete/Export checkboxes)
image_9 left: Settings (General Settings, Site Settings, Booking Settings, Payment Settings, Email Settings, SMS Settings, Notification Settings, SEO Settings, Security Settings, Integrations, Backup Settings, Maintenance Mode)
image_9 right: System Logs (table with ID, date/time, user, module, action, details, IP address, log level)
Architecture
Authentication Flow
Login page: same /login for both admin and user
On login, check isAdmin field in users table
If isAdmin=true → redirect to /admin
If isAdmin=false → redirect to /dashboard
Admin session stored same way (session cookie)
URL Structure
/admin → Admin Dashboard Overview
/admin/fleet → Fleet Management (Cars)
/admin/bookings → Bookings Management
/admin/customers → Customers Management
/admin/payments → Payments Management
/admin/analytics → Reports & Analytics
/admin/offers → Offers & Coupons
/admin/locations → Locations Management
/admin/reviews → Reviews & Ratings
/admin/blogs → Blogs Management
/admin/employees → Employees (uses users table with role filter)
/admin/roles → Roles & Permissions
/admin/settings → Settings
/admin/logs → System Logs
Admin Layout
Left sidebar: "LUXORA ADMIN PANEL" logo + all nav links
Top bar: search, notification bell, cart, profile with "Super Admin" badge
"Go to Website" link visible (navigates to /)
Sidebar shows same public TopNav content as user panel
Database Schema Changes
1. Add isAdmin to users table
ALTER TABLE users ADD COLUMN is_admin BOOLEAN NOT NULL DEFAULT FALSE;

2. Add system_logs table
systemLogsTable = pgTable("system_logs", {
  id: serial().primaryKey(),
  userId: integer(),
  userName: text(),
  module: text(),          // "Bookings", "Customers", "Fleet", etc.
  action: text(),          // "Create", "Update", "Delete", "Login", etc.
  details: text(),
  ipAddress: text(),
  logLevel: text(),        // "info", "warning", "error"
  createdAt: timestamp()
})

3. Add employees table
employeesTable = pgTable("employees", {
  id: serial().primaryKey(),
  name: text(),
  email: text(),
  phone: text(),
  role: text(),            // "Fleet Manager", "Booking Manager", etc.
  department: text(),
  status: text(),          // "active", "inactive"
  joinedAt: timestamp(),
  avatar: text(),
  salary: numeric(),
  createdAt: timestamp()
})

4. Add roles table
rolesTable = pgTable("roles", {
  id: serial().primaryKey(),
  name: text(),
  description: text(),
  usersCount: integer(),
  status: text(),
  isSystem: boolean(),
  permissions: text(),     // JSON string of permissions object
  createdAt: timestamp()
})

Backend API Endpoints
Admin Middleware
requireAdmin(req, res, next) — checks req.session.userId + isAdmin field

Admin Routes: /api/admin/*
GET /api/admin/stats — dashboard KPI stats
GET /api/admin/revenue — revenue over time data for charts
GET /api/admin/recent-bookings — 5 most recent bookings
GET /api/admin/recent-customers — 5 newest customers
GET /api/admin/top-vehicles — cars sorted by booking count
GET /api/admin/booking-status — counts by status for pie chart
GET /api/admin/revenue-by-category — totals grouped by car category
Cars
GET /api/admin/cars — paginated, filterable car list
POST /api/admin/cars — add new car
PATCH /api/admin/cars/:id — update car
DELETE /api/admin/cars/:id — delete car
Bookings
GET /api/admin/bookings — all bookings with filters
PATCH /api/admin/bookings/:id — update booking status
Customers
GET /api/admin/customers — all users (non-admin)
GET /api/admin/customers/:id — user detail
PATCH /api/admin/customers/:id — update user
DELETE /api/admin/customers/:id — delete user
POST /api/admin/customers/email — send email to user(s)
Payments
GET /api/admin/payments — all wallet transactions
Offers
GET /api/admin/offers — coupons/offers list
POST /api/admin/offers — create offer
PATCH /api/admin/offers/:id — update offer
DELETE /api/admin/offers/:id — delete offer
Locations
GET /api/admin/locations — all locations
POST /api/admin/locations — add location
PATCH /api/admin/locations/:id — update
DELETE /api/admin/locations/:id — delete
Reviews
GET /api/admin/reviews — all reviews with filters
PATCH /api/admin/reviews/:id — approve/reject review
Blogs
GET /api/admin/blogs — all blog posts
POST /api/admin/blogs — create post
PATCH /api/admin/blogs/:id — update post
DELETE /api/admin/blogs/:id — delete post
Employees
GET /api/admin/employees — employee list
POST /api/admin/employees — add employee
PATCH /api/admin/employees/:id — update
DELETE /api/admin/employees/:id — delete
Roles
GET /api/admin/roles — roles list
POST /api/admin/roles — create role
PATCH /api/admin/roles/:id — update
Logs & Settings
GET /api/admin/logs — system logs with pagination
GET /api/admin/settings — site settings
PATCH /api/admin/settings — update settings
GET /api/admin/analytics — detailed analytics data
Frontend Files to Create
Layout
artifacts/luxora/src/components/layout/AdminLayout.tsx — Admin shell with sidebar + topbar
Context
artifacts/luxora/src/context/AdminContext.tsx — admin state (stats, etc.)
Pages (all at artifacts/luxora/src/pages/admin/)
index.tsx — Dashboard Overview
fleet.tsx — Fleet Management
bookings.tsx — Bookings Management
customers.tsx — Customers Management
payments.tsx — Payments Management
analytics.tsx — Reports & Analytics
offers.tsx — Offers & Coupons
locations.tsx — Locations Management
reviews.tsx — Reviews & Ratings
blogs.tsx — Blogs Management
employees.tsx — Employees
roles.tsx — Roles & Permissions
settings.tsx — Settings
logs.tsx — System Logs
App.tsx additions
Add AdminRoute guard (checks isAdmin)
Add all /admin/* routes
Seed Data
Admin user: admin@luxora.in / admin123 with isAdmin=true
5 sample employees
5 sample roles with permissions
20 sample system logs
Execution Order
Update DB schema (isAdmin, system_logs, employees, roles tables)
Push schema changes
Create admin API routes file
Register admin routes in app
Create AdminLayout component
Update AuthContext to handle admin redirect
Update login page to redirect admin to /admin
Create all admin page files
Register admin routes in App.tsx
Seed admin user + demo data
Restart services and verify

## Status: COMPLETED ✅

---

## Progress Log

### ✅ Initial Build (pre-import)
All 15 admin pages built:
- /admin (Dashboard Overview) — stats, charts, top vehicles, recent bookings/customers
- /admin/fleet — Fleet CRUD with add/edit/delete modals
- /admin/bookings — Booking list with status filter and status update
- /admin/customers — Customer list, select + email, delete
- /admin/payments — Wallet transactions list
- /admin/analytics — Revenue charts, pie, bar, weekly comparison, insights
- /admin/offers — Coupon CRUD
- /admin/locations — Location CRUD with type/status
- /admin/reviews — Review moderation (approve/reject)
- /admin/blogs — Blog CRUD with status filter
- /admin/employees — Employee list
- /admin/roles — Role + permission matrix
- /admin/settings — Settings with sidebar nav
- /admin/logs — System log viewer with module/level filter
- /admin/email — Email CRM (compose + send to customer segments)

All API routes built in artifacts/api-server/src/routes/admin.ts (protected by requireAdmin middleware).
DB schema: isAdmin, system_logs, employees, roles tables — all seeded.

---

### ✅ Fixes Applied (2026-08-04)

**Backend (artifacts/api-server/src/routes/admin.ts)**
- Removed duplicate /admin/revenue route that returned Math.random() data — was shadowing the real DB-backed implementation at the bottom of the file
- Analytics weekly comparison (/admin/analytics): replaced hardcoded simulated weekly data with real PostgreSQL queries grouping bookings by week-of-month for current month vs last month

**Frontend (artifacts/luxora/src/pages/admin/)**
- analytics.tsx: Revenue line chart now fetches real data from /admin/revenue instead of using hardcoded May dates; added parallel fetch of revenue + analytics data
- settings.tsx:
  - Added "Site Settings" section (branding, contact info, social media links, SEO meta)
  - Added "Payment Settings" section (security deposit, late fee, GST %, refund days, Razorpay/wallet/auto-refund toggles)
  - Added "Notification Settings" section (channels: email/SMS/push; alert types: new booking, cancellation, payment, review, low fleet; fleet threshold input)
  - Wired Save button to actually call PATCH /admin/settings API (was just a fake timeout before)
  - Added useEffect to load current settings from API on mount
  - All 7 sections now fully implemented (was 3 "coming soon" sections before)
- logs.tsx: Fixed pagination bug — clicking page 2+ now retains active module/level filters (was calling load(p) without filters, reverting to unfiltered results)
- customers.tsx: Fixed fabricated "This Month" stat — was Math.floor(total * 0.15); now counts real customers with createdAt in current month
- locations.tsx: Added Latitude and Longitude input fields to Add/Edit Location modal (were defined in EMPTY but not rendered)

---

### ✅ Schema & Type Fixes (2026-08-05)

**DB Schema additions (lib/db/src/schema/)**
- reviews.ts: Added `status` (approved/pending/rejected) and `isVerified` columns
- coupons.ts: Added `createdAt`, `maxUses`, `usedCount`, `isActive` columns
- blog.ts: Added `status` (published/draft/scheduled), `views`, and `createdAt` columns
- locations.ts: Added `type` (pickup/dropoff/both), `state`, `isActive`, `lat`, `lng` columns
- New site-settings.ts: `site_settings` table with persisted JSON `data` column
- All new columns have safe defaults; schema pushed to DB via drizzle-kit push

**Settings persistence**
- /admin/settings GET: now reads from `site_settings` DB table, falls back to DEFAULT_SETTINGS if no row
- /admin/settings PATCH: upserts JSON blob to `site_settings` table — settings now survive API restarts

**TypeScript fixes**
- api-server: All 8 type-contract errors in admin.ts resolved (reviews.status, coupons.createdAt, blog.status/createdAt, siteSettingsTable import)
- lib/db: Rebuilt TypeScript declarations (lib/db/dist/) so api-server project references resolve correctly
- lib/api-client-react: Added `avatar` to UserProfileUpdate in both source and dist .d.ts
- lib/api-zod: Added `avatar` to UserProfileUpdate
- luxora frontend: Fixed TS2353 in DashboardContext.tsx (avatar field), TS7006 implicit any in dashboard/bookings.tsx (5 filter callbacks), TS7006 implicit any in pages/index.tsx (popularCars map)
- cars/[id].tsx: Fixed TS2353 — `type` → `category` + added missing `rating/reviews` fields to addToWishlist call

**Result: 0 type errors in api-server, 0 non-pre-existing errors in luxora frontend**
