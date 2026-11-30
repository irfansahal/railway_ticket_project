# Problem Statement — Railway Ticket Booking System

> Status: **Approved** — 2026-11-30
> Phase: Requirements

## 1. Context & Purpose

**Project type:** Portfolio / learning project demonstrating full-stack engineering skills.

**Scenario (fictional but realistic):** A regional train operator currently handles reservations through physical ticket counters. The operator wants a modern web system where passengers can search, book, and pay for tickets themselves, while staff manage trains and oversight through dedicated roles.

> The scenario is invented for the purposes of this project — no real operator, real passengers, or real money is involved.

## 2. The Problem

Today, counter-based booking means passengers must travel to a station, wait in line, and depend on a clerk to check availability and hand-write a ticket. This creates:

- **No self-service visibility** — passengers can't check whether seats exist before traveling
- **Queues and wasted time** — every transaction requires an in-person visit
- **Manual error risk** — hand-written seat/ticket records are easy to duplicate or mis-assign
- **Scattered records** — tickets are paper and easily lost; there is no searchable booking history
- **No pricing transparency** — passengers learn the fare only at the counter

## 3. Target Users

| Role | What they need |
|---|---|
| **Passenger** | Register/log in, search trains between stations on a date, see availability, book any number of seats (no per-passenger limit for simplicity), pay (mock), receive a ticket with a PNR by email, and view their booking history |
| **Operator** | Manage their own trains, routes, schedules, and pricing |
| **Admin** | Oversee the whole system — users and all data |

## 4. Goals

1. A passenger can complete the full journey: **search → select seats → book → mock payment → email ticket with PNR → view in history**
2. Seat availability stays accurate — a train with at most **100 seats, single class** is never overbooked
3. The three roles are clearly separated, each seeing only what their role allows
4. Booking confirmation email is actually delivered
5. The project is simple and deployable to Vercel
6. Documentation in `docs/` supports every decision

## 5. Project Boundaries

### In scope

- Train search by source, destination, and date
- Accounts: registration, login, roles (passenger / operator / admin)
- Seat booking with availability counting (max 100 seats per train, no seat classes, no seat selection)
- Mock/simulated payment step (no real gateway)
- Ticket with PNR + booking confirmation email
- Passenger booking history
- Operator: create/edit trains, routes, schedules, prices
- Admin: user and data oversight
- Simple Vercel deployment

### Out of scope (explicitly excluded)

- ❌ Cancellation, refunds, waitlists
- ❌ Seat classes or seat-map selection
- ❌ Per-passenger booking limits per train
- ❌ Real payment gateways or money handling
- ❌ Counter/clerk role
- ❌ Live train tracking or multi-leg/journey transfers
- ❌ Mobile apps; notifications beyond one confirmation email

### Success criteria

A new user can register, find a train, book seats, "pay", and receive a ticket email — and two passengers can never receive the same seat on the same train.

## 6. Decisions Made in This Phase

| # | Decision | Choice |
|---|---|---|
| 1 | Project purpose | Portfolio / learning project |
| 2 | User roles | Passenger + Operator + Admin (3 roles) |
| 3 | Problem framing | Fictional realistic scenario |
| 4 | Core journey | Search → book → account → payment; **no** cancellation/refund/waitlist |
| 5 | Seat rules | Max 100 seats per train, single class, no seat picking, no per-passenger booking limit |
| 6 | Payment | Simulated / mock payment |
| 7 | Email | Booking confirmation only |
| 8 | Deployment target | Simple Vercel deployment |
| 9 | Overall complexity | Simple to medium |

## 7. Deferred to Design Phase

Tech stack, data model, API contract, email provider, concurrency strategy for seat allocation, deployment topology.
