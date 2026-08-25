# University Management System — Frontend (hardcoded/mock data)

## Flow
`/register` → (optional migration form toggle) → `/admission-test` (5 MCQs, 50% pass mark,
1 retry) → on pass, student auto-created and routed to `/student/dashboard`.

`/admin/dashboard` is reachable directly (no login gate yet — auth comes with the backend).

## Pages built
- **Register** (`pages/auth/register`) — student details + transfer-student migration
  toggle (verifies against hardcoded `MIGRATION_RECORDS` lookup)
- **Admission Test** (`pages/auth/admission-test`) — 5 MCQs, score ≥50% passes,
  first fail → 1 retry, second fail → rejected screen
- **Admin Dashboard** — stat cards + status doughnut chart + students-per-department bar chart
- **Admin Students** — search by name/email/phone, inline status dropdown
  (Activated/Deactivated/Suspended), **soft delete** (sets status to Deactivated,
  never removes the row), expandable row showing department/semester/CGPA/credit
  hours/courses taken
- **Admin Courses** — full CRUD (code, title, department, semester, credit hours, fee)
- **Admin Departments** — full CRUD (name, code)
- **Student Dashboard** — semester/CGPA/credit-hours stat cards + CGPA trend line chart
  + enrolled courses list with fees
- **Student Register Courses** — checkbox list filtered to the student's department,
  enforces min 4 / max 6 selection before Save is enabled

## Mock → Real API swap
Every data method lives in `src/app/core/services/*.ts` and already returns an
**Observable** — exactly the shape `HttpClient` returns. Each service file has a
`TODO(API):` comment block listing the exact endpoint to wire in later, e.g.:

```ts
// services/students.service.ts
// TODO(API): GET    /api/students?search=
// TODO(API): PATCH  /api/students/{id}/status
// TODO(API): DELETE /api/students/{id}   (soft delete)
```

When the .NET backend is ready, only these service files change — every component
uses `toSignal(service.method())`, so no component code needs touching.

## Theme
Maroon (`--color-brand-*`, base `#7f1d1d`) + white, defined in `src/styles.css`.

## Not built yet (say the word and I'll add these)
- Login/auth gating for `/admin` and `/student` routes (comes naturally with the
  real backend's JWT auth)
- Reports/analytics beyond the 3 charts already in place
- Fee payment/voucher download
