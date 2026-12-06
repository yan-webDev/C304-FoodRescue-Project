# C304-FoodRescue-Project
This repo is for our C304 CA1 Project: **FoodRescue**, a React web app that brings food donors and charities into one place, so surplus food is collected in time instead of being thrown away.

**Team**

| Member | Student ID | Module |
|---|---|---|
| Yan Paing Oo | 25036509 | Charity module, shared setup and integration |
| WX | 25034337 | Donor module |
| Linn | [Student ID] | Admin and Coordination module |

## 🚀 Getting Started (How to Clone and Run)

1. Clone the repository to your computer: `git clone https://github.com/yan-webDev/C304-FoodRescue-Project.git` (Note: Because you are cloning, you DO NOT need to run `git init`! Git is already set up for you.)
2. Go into the project folder: `cd C304-FoodRescue-Project`
3. Install all project dependencies: `npm install` (This automatically reads package.json and installs React and react-scripts.)
4. Start the app: `npm start`
5. View the website: Open your browser and go to `http://localhost:3000`
6. Try every role: There is no login in CA1. Click the profile avatar (top right) and use **Viewing as (demo)** to switch between a donor, a charity and the admin.

## 🍞 Problem Statement

Walk past a bakery near closing time and you'll often see trays of bread and pastries still on the shelves. Some will be sold at a discount, but much of it ends up in the bin, even though it is still perfectly good to eat. Across Singapore, this adds up quickly. In 2025 alone, Singapore generated **790,000 tonnes of food waste**, and only **18%** of it was recycled.

At the same time, food banks, soup kitchens and community groups are working hard to feed families, seniors and individuals who need support. Many of these groups would gladly take surplus food. The challenge is getting the food from the businesses that have it to the charities that need it, before it expires.

Today, this mostly happens through messages, phone calls and social media posts. A bakery might message a few charities it knows, a charity might call around to see who has food, and each side keeps its own notes. Because everything is spread out and recorded by hand, updates get missed, several charities chase the same food, nobody is quite sure who has agreed to collect what, and food can expire while everyone waits for replies. Food charities are stretched, so time wasted on back-and-forth coordination is time they can't spare.

> **How might we** make it easier for food businesses and charities to match surplus food with the people who need it, so more good food is collected in time instead of being thrown away?

### Pain points
1. **Missed updates**: Charities don't know when food has already been taken, so they may travel for nothing.
2. **Duplicated effort**: Several charities contact the same donor about the same food.
3. **Unclear ownership**: It isn't clear which charity agreed to collect a donation, or how much it is taking.
4. **Poor user experience**: Donors spend time replying to messages, and food expires while people wait.

## 👥 Target Users and Core User Needs

### Target users
- **Food donors:** Small food businesses such as bakeries, cafés, restaurants, hawker stalls and small supermarkets. They often have unsold food at the end of the day that is still safe to eat for a few hours. They want to donate it, but are too busy to contact different charities, and often don't know if anyone will come to collect it.
- **Charities:** Small food support groups such as food banks, soup kitchens, welfare homes and community groups. They have limited transport, storage and manpower, and some only accept certain food, like Halal food. They waste time searching through messages for available food and sometimes arrive to find it already taken.
- **Admin:** FoodRescue staff who check that every organisation is real before it can use the app.

### Core user needs
- **Donors** need a quick way to list their surplus food with its quantity, expiry time and pickup time. They also want to choose which charity collects their food, and to know when it has been collected.
- **Charities** need to see all available food in one place instead of contacting donors one by one, and to find food that suits them, such as Halal food or food in their area. They want to collect the most urgent food first before it expires, request only the amount they can use, and know whether their request is approved, so they know exactly where and when to pick it up.
- **Admin** needs to make sure only real, verified organisations can list or request food, and to see how much food the app is rescuing.

## 💡 Proposed Solution and Core Values

FoodRescue brings food donors and charities into one place. Donors list their surplus food with its quantity, expiry time and pickup window. Charities browse the available food, request only the amount they need, and wait for the donor to approve. Once approved, the pickup appears in a shared collection schedule, and the charity marks it as collected and then distributed. A dashboard shows how much food has been rescued. An admin checks and verifies every donor and charity, so only real organisations can use the app.

**Core values**
- **Charities get what they need.** Charities choose the food and the amount they need. They can look for food that suits them, like Halal food or food near them, and food that fits their needs is clearly marked.
- **One food, one charity.** When a donor accepts a charity's request, that food is saved for that charity only. The app never gives away more food than there is, so two charities never come for the same food. Everyone can see who is collecting and when.
- **Urgent food first.** Each listing shows how much time is left before it expires. Food that expires soonest is shown first, and expired food cannot be requested.
- **See where the food goes.** Each donation is tracked from the moment it is listed until it is given out. The dashboard shows how much food has been saved, and donors can see how much they have helped.

## ✨ Feature List

### WX – Donor Module
1. **Create Donation Listing** – List surplus food: name, category, quantity, unit, weight, Halal tag, storage type, expiry time and pickup window. The form checks every field (whole-number quantity, expiry and pickup start in the future, pickup window ends before expiry) and shows error or success messages. Unverified donors cannot list food.
2. **Manage My Donations** – See your own donations in status tabs (Available, Fully Reserved, Cancelled, Expired) with quantity left (e.g. "20 of 30 left"). Cancel a donation if nobody has been approved yet.
3. **Approve or Reject Requests** – See which charities requested your food and approve or reject them. The app won't approve more than the quantity left. When all food is approved, the donation becomes Fully Reserved and other pending requests are rejected automatically.

### Yan – Charity Module
4. **Browse Available Donations** – Food from all verified donors shown as list rows with a real food photo, quantity left (with a progress bar), area and an expiry countdown. Food expiring soonest is shown first, food expiring within 3 hours gets a pulsing urgent badge, and food that suits your charity gets a "Matches your needs" badge.
5. **Search and Filter** – Search by food name, filter by category using clickable chips, and filter by area, storage type, Halal only or "expiring soon". Filters can be combined. A "Clear filters" button appears when nothing matches.
6. **Request Food and Track Requests** – Open Donation Details (with a breadcrumb back to the list) and request part or all of a donation with a short note. The form checks the amount and blocks duplicate requests. My Requests shows Pending, Approved, Rejected and Cancelled tabs. Cancel a pending request. The donor's exact address and contact only appear after approval.

### Linn – Admin and Coordination Module
7. **Manage Organisations** – The admin sees all donor and charity accounts, adds new organisations (with validation), checks each charity against the official Charity Portal, then verifies or deactivates it. Only verified organisations can list or request food, and a deactivated donor's food is hidden.
8. **Collection Schedule and Status** – Approved requests sorted by pickup time, showing who is collecting what, where and when. The charity marks a pickup as Collected, then Distributed (with number of people served). Late pickups get a warning badge. The donor sees the update too, and the admin sees all pickups.
9. **Dashboard** – Shows food rescued (kg), pickups scheduled, people served and food expiring soon. Each role sees its own numbers, donors see their own impact, and the admin sees totals for the whole app.

### Shared (set up by Yan)
- Portal layout: top bar (logo, notification bell, profile menu) and a fixed left sidebar with role-based page links
- Notification bell with unread count, built from real data (new requests for donors, approvals for charities, organisations waiting for verification for the admin), with "Mark all as read"
- Profile menu with the "Viewing as (demo)" account switcher
- Reusable components: DonationCard, StatusBadge, EmptyState
- Food photos on all donation cards and the Donation Details page
- Clean portal-style design with real food photos, hover effects and a phone layout

## 🧭 Page and Navigation Flow

React Router is covered after CA1, so pages are switched using a `page` state in `App.js` (conditional rendering). In CA2 these become real routes.

### Pages
FoodRescue has eight pages.

| Page | Who uses it | Purpose | Planned route (CA2) |
|---|---|---|---|
| Dashboard | Donor, Charity, Admin | Food rescued, expiring soon, own impact | `/dashboard` |
| Create Donation | Donor | List surplus food | `/donations/new` |
| My Donations | Donor | Own donations, approve or reject requests | `/my-donations` |
| Available Donations | Charity | Browse food with search and filters | `/donations` |
| Donation Details | Charity | One donation's details and request form | `/donations/:id` |
| My Requests | Charity | Status of own requests | `/requests` |
| Manage Organisations | Admin | Add, verify or deactivate organisations | `/admin/organisations` |
| Collection Schedule | Donor, Charity, Admin | Approved pickups, Collected → Distributed | `/schedule` |

### Navigation
Every page has a top bar and a fixed sidebar on the left. The sidebar links change depending on who is using the app:
- **Donor:** Dashboard · Create Donation · My Donations · Collection Schedule
- **Charity:** Dashboard · Available Donations · My Requests · Collection Schedule
- **Admin:** Dashboard · Manage Organisations · Collection Schedule

The top bar holds the notification bell and the profile menu. The profile menu holds the "Viewing as" switcher to choose which donor, charity or admin is using the app. Donation Details is not in the sidebar: charities open it by clicking "View details" on a donation card and return to the list using the breadcrumb ("Available Donations › food name").

### Main user flow
```
ADMIN                      DONOR                         CHARITY
Manage Organisations
(verify bakery + charity)
        │
        └──────────────►  Create Donation
                          (list 30 loaves)
                                │
                                └──────────────────►  Available Donations
                                                             │
                                                       Donation Details
                                                       (request 20 loaves)
                                                             │
                          My Donations  ◄──── Pending ───────┘ (My Requests: Pending)
                          (approve)
                                │
                                └──── Approved ────►  My Requests
                                                      (address now shown)
                                                             │
                          Collection Schedule  ◄────────────►│
                                                      Collected → Distributed
                                                             │
                                  Dashboard updates (food rescued, people served)
```

1. The admin verifies a bakery and a charity on Manage Organisations, so both can use the app.
2. The bakery lists 30 loaves of bread on Create Donation.
3. The charity finds the bread on Available Donations, opens Donation Details and requests 20 loaves. The request shows as Pending on My Requests, and the bakery gets a notification.
4. The bakery sees the request on My Donations and approves it. Quantity left drops to 10.
5. The pickup appears on the Collection Schedule for both the bakery and the charity, and the charity can now see the bakery's pickup address.
6. After collecting the bread, the charity marks it as Collected, and once the food has been given out, marks it as Distributed.
7. The Dashboard updates to show the extra food that has been rescued.

## 🌳 Component Tree

```
App  (state: currentUserId, page, selectedDonationId, organisations, donations, requests)
├── Navbar                      (top bar: bell, profile menu · sidebar: role links)  – Yan
│
├── Dashboard                   – Linn
│   ├── StatCard
│   ├── DonorImpactRow
│   └── EmptyState
├── Schedule                    – Linn
│   ├── PickupCard
│   │   └── StatusBadge
│   └── EmptyState
├── Orgs                        – Linn
│   ├── OrgCard
│   │   └── StatusBadge
│   └── EmptyState
│
├── Donate                      – WX
├── MyDonations                 – WX
│   ├── DonorDonationCard
│   │   └── StatusBadge
│   └── EmptyState
│
├── Available                   – Yan
│   ├── DonationCard
│   │   └── StatusBadge
│   └── EmptyState
├── Details                     – Yan
│   ├── StatusBadge
│   └── EmptyState
└── MyRequests                  – Yan
    ├── RequestCard
    │   └── StatusBadge
    └── EmptyState
```

**Folder structure**
```
src/
  App.js                 state, page switching, passes props to pages
  index.css              portal layout and all styles
  components/            navbar.js, card.js, badge.js, empty.js
  pages/                 dashboard, donate, myDonations, available, details, myRequests, schedule, orgs
  helpers/helpers.js     getTimeLeft, isUrgent, formatDateTime, findById, getPhoto
  data/mockData.js       mock data (pretend database)
public/images/           food photos
```

**How data moves:** all shared data lives in `App` (lifting state up) and is passed down as props. Pages change it by calling setter functions passed as props, e.g. Details calls `setRequests` to add a request, and My Donations calls `setRequests` and `setDonations` to approve it.

## 🗂️ Mock Data and Planned Backend Entities

All data is in `src/data/mockData.js`. Names, addresses and phone numbers are made up but realistic (Singapore areas, HDB addresses, 8-digit numbers). Times are calculated from "now", so the demo always shows realistic expiry countdowns. The sample data includes every status (4 Available, 2 Fully Reserved, 2 Expired, 2 Cancelled donations; Pending, Approved, Rejected and Cancelled requests) and one unverified charity to demo verification.

The arrays are linked by ids, exactly like database tables:

| Entity | Fields | Links |
|---|---|---|
| **User** | id, name, email, organisationId | → Organisation |
| **Organisation** | id, name, role (donor / charity / admin), area, address, contactNumber, halalOnly, verified | |
| **FoodCategory** | id, name | |
| **FoodDonation** | id, donorId, foodName, categoryId, quantity, quantityLeft, unit, weightKg, isHalal, storageType, expiryTime, pickupStart, pickupEnd, status (Available / Fully Reserved / Expired / Cancelled), imageUrl, createdAt | → Organisation (donor), FoodCategory |
| **DonationRequest** | id, donationId, charityId, quantity, note, status (Pending / Approved / Rejected / Cancelled), pickupTime, collectionStatus (Scheduled / Collected / Distributed), peopleServed, createdAt | → FoodDonation, Organisation (charity) |

**CA2 additions:** password hash and real login for User; image upload for FoodDonation; expired donations updated automatically by the server.

## 🔌 Planned API Endpoints (CA2)

| Method | Path | Purpose | Expected data (request → response) |
|---|---|---|---|
| POST | `/api/auth/login` | Log in | `{ email, password }` → `{ token, user }` |
| GET | `/api/organisations` | List all organisations (admin) | → `[Organisation]` |
| POST | `/api/organisations` | Add an organisation (admin) | `{ name, role, area, address, contactNumber, halalOnly }` → `Organisation` |
| PATCH | `/api/organisations/:id/verify` | Verify or deactivate (admin) | `{ verified }` → `Organisation` |
| GET | `/api/categories` | List food categories | → `[FoodCategory]` |
| GET | `/api/donations?status=Available&area=&categoryId=&halal=&search=` | Browse available food with filters (charity) | → `[FoodDonation]` |
| GET | `/api/donations/:id` | One donation's details | → `FoodDonation` |
| GET | `/api/donations/mine` | Donor's own donations | → `[FoodDonation]` |
| POST | `/api/donations` | Create a donation (donor) | `{ foodName, categoryId, quantity, unit, weightKg, isHalal, storageType, expiryTime, pickupStart, pickupEnd }` → `FoodDonation` |
| PATCH | `/api/donations/:id/cancel` | Cancel a donation (donor) | → `FoodDonation` |
| GET | `/api/donations/:id/requests` | Requests for one donation (donor) | → `[DonationRequest]` |
| POST | `/api/requests` | Request food (charity) | `{ donationId, quantity, note }` → `DonationRequest` |
| GET | `/api/requests/mine` | Charity's own requests | → `[DonationRequest]` |
| PATCH | `/api/requests/:id/approve` | Approve a request (donor) | → `{ request, donation }` (quantityLeft updated) |
| PATCH | `/api/requests/:id/reject` | Reject a request (donor) | → `DonationRequest` |
| PATCH | `/api/requests/:id/cancel` | Cancel own pending request (charity) | → `DonationRequest` |
| GET | `/api/schedule` | Approved pickups for the logged-in user | → `[DonationRequest]` |
| PATCH | `/api/requests/:id/collection` | Mark Collected / Distributed (charity) | `{ collectionStatus, peopleServed }` → `DonationRequest` |
| GET | `/api/dashboard` | Impact numbers for the logged-in user | → `{ kgRescued, pickupsScheduled, peopleServed, expiringSoon }` |
| GET | `/api/notifications` | Notifications for the logged-in user | → `[Notification]` |

## 🤝 Task Allocation and Individual Contribution

| Member | Module | Pages / components / features owned | Files |
|---|---|---|---|
| **Yan Paing Oo** | **Charity module** | **Features 4–6:** Available Donations (donation rows, search, category chips and filters, "Matches your needs", urgent badge, soonest-expiry sorting); Donation Details (request form, validation, duplicate check, breadcrumb); My Requests (status tabs with counts, cancel, address only after approval). **Component:** DonationCard. | `pages/available.js`, `pages/details.js`, `pages/myRequests.js`, `components/card.js` |
| **WX** (git name "Jerry") | **Donor module** | **Features 1–3:** Create Donation (form with full validation, Halal, storage, expiry and pickup window); My Donations (status tabs, quantity left, cancel donation); approve / reject charity requests with the "never approve more than what's left" rule and Fully Reserved status | `pages/donate.js`, `pages/myDonations.js` |
| **Linn** (git name "THETMONLINN654") | **Admin and Coordination module** | **Features 7–9:** Manage Organisations (verify / deactivate, tabs, search, Charity Portal link); Collection Schedule (pickups by status, Collected → Distributed with people served, late pickup badge, role-based view); Dashboard (impact numbers for each role, expiring soon, upcoming pickups, donor impact table) | `pages/orgs.js`, `pages/schedule.js`, `pages/dashboard.js` |

### Shared setup and integration (Yan)

Besides the charity module, Yan set up the shared files that every module uses, and integrated everyone's work.

| File | What it does | Used by |
|---|---|---|
| `App.js` | Holds all shared data in state (organisations, donations, requests, current user, page), switches pages and passes data and setter functions to each page as props | Every page |
| `components/navbar.js` | Top bar (logo, notification bell with "Mark all as read", profile menu with the "Viewing as" switcher) and the fixed sidebar with role-based page links | Every page |
| `components/badge.js` | `StatusBadge`: coloured label for statuses and urgency | Details, My Requests, My Donations, Dashboard, Manage Organisations, Collection Schedule, DonationCard |
| `components/empty.js` | `EmptyState`: message shown when a list has nothing to show | Available, Details, My Requests, My Donations, Dashboard, Manage Organisations, Collection Schedule |
| `helpers/helpers.js` | Small shared functions: `findById`, `getTimeLeft`, `isUrgent`, `formatDateTime`, `getPhoto` | App, Navbar, DonationCard and every page |
| `data/mockData.js` | Mock data for CA1 (pretend database), linked by ids like database tables | App (passed down to every page) |
| `index.css` | Portal layout, colours, fonts and all styles | Whole app |
| `public/images/` | Real food photos | DonationCard and Donation Details |

**Integration work**
- Merged teammates' branches into `test` and then `main`, and resolved merge conflicts.
- Fixed integration issues: missing styles, pending requests stuck after food ran out, form validation gaps, and deactivated donors' food still showing.
- Added Add Organisation, the real food photos and the portal layout redesign.


### Improvement notes

**Yan Paing Oo**

*Design*
- Redesigned the layout from a top navigation bar into a portal layout: a sticky top bar and a fixed sidebar, so navigation is always visible on every page.
- Replaced the cartoon images with real food photos, so donations look realistic.
- Changed the big donation cards into list rows that are easier to scan and compare.
- Changed the category dropdown on Available Donations into clickable chips, so all categories are visible and one click filters the list.
- Added a quantity-left progress bar on donation rows and the Donation Details page.

*Logic (bugs found and fixed while integrating everyone's modules)*
- Food from deactivated donors was still showing on Available Donations. It is now hidden by checking the donor's `verified` status.
- Pending requests stayed stuck after a donation ran out. They are now handled when the food is fully reserved.
- Closed gaps in form validation (empty, zero, decimal and too-large quantities on the request form).

**Wei Xiang**

*Design*
- Added a "N pending" badge on each donation in My Donations, so the donor can see which donations need a reply.
- Put Approve and Reject side by side on one line, with the "Only N left" warning above them, so the buttons are easier to find and click.
- Added a confirm step before cancelling a donation ("Cancel this donation? Pending requests will be cancelled too."), to stop accidental cancels.

*Logic*
- Donations with more pending requests now appear first in My Donations, then newest first, so the donor answers the urgent ones first.
- Added a pop-up alert (plus the red message box) when a donor tries to approve more than what is left. The donor now notices the error, and the approval is still blocked.
- Reset the "Are you sure?" confirmation after a cancel, so it never stays open on the wrong card.

**Linn**

Design
- Followed the team colour scheme strictly on all three pages: green only for good results (Verified, Distributed), red only for urgent items (food expiring within 3 hours, pickup time passed), grey for everything else.
- Made the Dashboard change with the role: admin sees totals for the whole app, donors see their own impact, charities see their next pickups and requests waiting.
- Added status tabs with counts on the Collection Schedule (Scheduled, Collected, Distributed) and role tabs on Manage Organisations, so users can filter with one click.
- Showed "Not verified" organisations first on Manage Organisations, with a link to the Charity Portal, so the admin sees the work to do straight away.
- Wrapped the donor impact table so it scrolls sideways on small screens instead of breaking the layout.

Logic
- Food rescued is counted in kg by the share each charity collected (e.g. 20 of 30 loaves from a 15 kg donation = 10 kg), so one donation shared by several charities is not counted twice.
- Only Approved requests become pickups, and food only counts as rescued once it is Collected or Distributed.
- Only the charity collecting the food can move a pickup from Scheduled → Collected → Distributed. Donors and the admin can view but not change it.
- "People served" is optional and accepts digits only, so the Dashboard total is always a whole number.
- Deactivating an organisation sets verified to false, which the Create Donation and Donation Details pages already check, so a deactivated account is blocked everywhere without changing other modules.

### Contribution evidence
- Every file starts with an owner comment, e.g. `// Yan - Charity module`.
- Each member worked on their own branch (`yan`, `test-donate`), merged into `test` for checking, then into `main`.
- Commit history: GitHub → **Insights → Contributors**.

**GitHub Insights (commits per collaborator):**

![GitHub Insights – commits per collaborator](screenshots/github-insights.png)

In the graph, **yan-webDev** is Yan, **WeiXiangWee** is WX and **THETMONLINN654** is Linn. "claude" is not a team member: it is an AI assistant (Claude Code) listed as co-author on one of Linn's commits (`df864ca`), so that same commit is counted under both names.

## 📸 Screenshots of Core Features

**Available Donations – search, category chips and filters (Yan)**

![Available Donations](screenshots/available-donations.png)

**Donation Details – request form with validation (Yan)**

![Donation Details](screenshots/donation-details.png)

**My Requests – status tabs (Yan)**

![My Requests](screenshots/my-requests.png)

**Create Donation (WX)**

![Create Donation](screenshots/create-donation.png)

**My Donations – approve or reject requests (WX)**

![My Donations](screenshots/my-donations.png)

**Dashboard (Linn)**

![Dashboard](screenshots/dashboard.png)

**Manage Organisations (Linn)**

![Manage Organisations](screenshots/manage-organisations.png)

**Collection Schedule (Linn)**

![Collection Schedule](screenshots/collection-schedule.png)

## 🔗 GitHub Repository
- Repository: https://github.com/yan-webDev/C304-FoodRescue-Project


## 📚 References

### Problem and context (why FoodRescue is needed)
- Seah, L. H., & Tay, P. L. L. (2026). *Hunger Report III: Landscape Study of Local Food Support*. Institute of Policy Studies, NUS (commissioned by The Food Bank Singapore). https://lkyspp.nus.edu.sg/docs/default-source/ips/hunger-report-part-iii_landscape-study-of-local-food-support.pdf – shows providers lack real-time visibility of surplus food, leading to missed rescue opportunities, overlaps and scheduling conflicts.
- Ministry of Social and Family Development (2022, 13 February). *Efforts to Prevent Duplication of Food Distribution to Reduce Manpower Wastage and to Ensure Consistency in Distribution Quantities*. https://www.msf.gov.sg/media-room/article/Efforts-To-Prevent-Duplication-Of-Food-Distribution-To-Reduce-Manpower-Wastage-And-To-Ensure-Consistency-In-Distribution-Quantities – food support is often uncoordinated and ad hoc, causing duplication and wastage.
- National Environment Agency (NEA). *Food Waste Management* – food waste statistics for Singapore. https://www.nea.gov.sg/our-services/waste-management/3r-programmes-and-resources/food-waste-management
- Ministry of Sustainability and the Environment (2026, 7 July). *Written Reply to Parliamentary Question on Food Waste Statistics*. https://www.mse.gov.sg/latest-news/written-reply-to-parliamentary-question-on-food-waste-statistics/
- Singapore Food Agency (SFA). *Food Donation* – guidelines for food donors. https://www.sfa.gov.sg/food-safety-tips/safe-food-practices/food-donation
- Singapore Statutes Online. *Good Samaritan Food Donation Act 2024*. https://sso.agc.gov.sg/Act/GSFDA2024
- The Food Bank Singapore. *About Us*. https://foodbank.sg/about/
- Forward Singapore. *Imperfectly Edible* (SG Food Rescue). https://forwardsingapore.gov.sg/oursgrevamp/home-new/stories/imperfectly-edible
- Charity Portal, Singapore – used to check charities in Manage Organisations. https://www.charities.gov.sg

### Technical (how the app was built)
- React. *State: A Component's Memory* – useState. https://react.dev/learn/state-a-components-memory
- React. *Passing Props to a Component*. https://react.dev/learn/passing-props-to-a-component
- React. *Sharing State Between Components* – lifting state up to App. https://react.dev/learn/sharing-state-between-components
- React. *Conditional Rendering*. https://react.dev/learn/conditional-rendering
- React. *Rendering Lists* – map and key. https://react.dev/learn/rendering-lists
- React. *Responding to Events*. https://react.dev/learn/responding-to-events
- React. *Updating Arrays in State* – spread, map and filter without mutating. https://react.dev/learn/updating-arrays-in-state
- React. *&lt;input&gt;* – controlled inputs. https://react.dev/reference/react-dom/components/input
- MDN. *Array.prototype.filter()*. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
- MDN. *Array.prototype.find()*. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
- MDN. *Array.prototype.sort()*. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
- MDN. *Spread syntax (...)*. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
- MDN. *Event: preventDefault()*. https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
- C304 Cloud Application Development lesson materials (Lessons 2–12), Republic Polytechnic
