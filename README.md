# Grocery Saver – Smart Shopping Plans
A web app that helps shoppers in Wellington plan a grocery trip by comparing supermarket prices and working out the **true cost** of a trip: the basket price plus the fuel it takes to get there and back.

**Live demo:** https://ggggrocery.vercel.app

![Grocery Saver screenshot1](docs/screenshot1.png)

> ENGR301/302 Team 13 project at Victoria University of Wellington. This GitHub repository is a mirror of the team's private university GitLab repository and is what the live site is deployed from. It is a coursework prototype, not a production system.

## What it does

- **Build a shopping list** with product search and auto-complete, quantities and units. No login needed.
- **Compare prices** across Pak'nSave, New World and Woolworths.
- **Generate shopping plans.** Driving mode splits the list across up to 7 stores and ranks plans by missing items first, then by price. Walking mode only considers stores within a set range (2 km by default).
- **True cost per plan:** basket total plus round-trip fuel cost (10 km/L, $2.80/L by default, or the chosen fuel station's price).
- **Share a list** with a link (`?list=<id>`); changes sync between devices.
- **Charts and CSV export** of the results (Recharts).
- **Mobile-responsive** layout.

## Tech stack

| Layer           | Technology                                                   |
| --------------- | ------------------------------------------------------------ |
| Frontend        | React 19, Vite, Recharts (hash-based views, no router library) |
| Backend         | Node.js, Express 5, Mongoose                                 |
| Database        | MongoDB Atlas                                                |
| Data collection | axios + Cheerio (Pak'nSave, New World), Playwright (Woolworths) |
| External API    | Google Distance Matrix (driving distance)                    |
| Hosting         | Vercel (frontend), Render (backend)                          |
| Testing         | Node's built-in test runner (`node:test`)                    |

## How it works

- **Plan generation** (`backend/services/planService.js`): picks the nearest branch of each chain and the nearest fuel station, then uses branch-and-bound to assign items to stores. Route lengths for store combinations are cached. Walking plans are in `walkingPlanService.js`, and ranking is in `planRanking.js`.
- **Product matching** (`backend/services/productNameMatch.js`): pre-fetches candidates from MongoDB, then whole-word matches them, handling plurals and spelling variants such as yogurt/yoghurt. Candidates are scored (exact name, generic name with size, first, last or middle word) and then ordered by category.
- **Distance** (`backend/services/distanceService.js`): uses Google Distance Matrix with a 3 s timeout. After a 403 response it pauses calls for 10 minutes, and when the API fails it falls back to straight-line distance × 1.3.


## API

| Method           | Path                           | Purpose                                           |
| ---------------- | ------------------------------ | ------------------------------------------------- |
| GET              | `/api/chains`                  | Active chains (`?type=supermarket\|fuel_station`) |
| GET              | `/api/branches`                | Active branches (`?chainId=`, `?type=`)           |
| GET              | `/api/products`                | Product names, units and images for auto-complete |
| POST             | `/api/compare`                 | Validate a list and compare prices                |
| POST             | `/api/true-cost`               | True cost per branch                              |
| POST             | `/api/plans`                   | Generate shopping plans                           |
| POST / GET / PUT | `/api/lists`, `/api/lists/:id` | Create, read and update shared lists              |

## My contributions (Pu Yu, technical lead)

- **Deployment:** set up the Vercel frontend, Render backend and MongoDB Atlas database, and the GitHub mirror that lets them deploy from the private university GitLab.
- **Data collection:** built the Cheerio scraper for Pak'nSave and New World, the Playwright scraper for Woolworths, and the database import scripts.
- **Product search and matching:** diagnosed matching failures with a script (8 of 18 test terms returned no exact match) and reworked exact and cross-store matching.
- **Mobile responsiveness:** fixed 7 layout defects and verified them on real devices, including one the browser emulator did not reproduce.
- **Documentation:** wrote the team's requirements, design and progress documents.

## Known limitations

- **Price data is a snapshot and may be out of date.** The scraping scripts and a daily refresh script exist, but a reliable scheduled job is not set up: the Pak'nSave / New World scraper was blocked by the retailers' anti-bot protection, and the Woolworths scraper only works when run manually on a local machine. There is no "last updated" indicator in the UI yet.
- **Shared lists have no access control.** Anyone with the link can edit the list.
- **No user accounts.** The app runs in guest mode only.
- **Test coverage is backend only.** There are no frontend tests.
- The backend has no `start` script yet (run `node server.js`).

## Team

Aiden Locke, Zijian Cao, Pu Yu, James Sheen Joseph.

## Project management documents

[WBS](docs/WBS.md) · [RACI](docs/RACI.md) · [Timeline](docs/Timeline.md) · [Communication Plan](docs/CommunicationPlan.md) · [Risk Register](docs/RiskRegister.md) · [Decision Log](docs/DecisionLog.md)