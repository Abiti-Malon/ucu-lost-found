# UCU Campus Lost & Found Web Application

## CSC1202 - Web and Mobile Applications Development
### Uganda Christian University - Advent 2026 Semester

A responsive web application that helps UCU students report lost or found items, search listings, submit private ownership claims, and allows an administrator to review claims and confirm returns.

This solves the problem where lost items were posted in different WhatsApp groups and never reached the owner. Now there is one shared place to search, claim, and close the search.

---

## Features

**1. User Accounts & Permissions**
- Student registration, login, logout
- Passwords hashed with bcrypt - never stored as plain text
- Students can only manage their own reports and view their own claims
- Admin functions restricted to administrator, enforced on backend

**2. Lost & Found Reports**
- Create and edit own reports
- Type: Lost / Found, Title, Category, Public Description, Date, Campus Location, Optional Photo
- For Found items: separate private identifying details field - visible only to reporter and admin
- Public listings do NOT show private contact details or claim evidence

**3. Searching & Browsing**
- Search by keyword
- Filter by Category, Campus Location, Date, Lost / Found
- Clear status: Open / Returned

**4. Ownership Claims**
- Logged-in student can claim a found item by privately explaining why it belongs to them
- Claimant can view claim status and admin response
- Claim evidence visible only to claimant and admin
- Student cannot claim an item they reported as found

**5. Claim Review & Return**
- Admin can Approve / Reject a claim with a reason
- Approval = accepted for collection
- Item marked Returned only after collection is confirmed
- System prevents more than one approved claim per item
- System prevents further claims after item is returned

---

## Tech Stack

- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MySQL (XAMPP)
- **Auth:** bcrypt password hashing
- **Other:** Responsive design for mobile and desktop

---

## Prerequisites

- Node.js v18 or above
- XAMPP (Apache + MySQL) OR MySQL Server
- Git
- Modern browser (Chrome recommended)

---

## Installation & Setup

### 1. Clone Repository
```bash
git clone <your-github-link>
cd ucu-lost-found