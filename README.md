# LevyPass

**Pay once for morning. Waka free all day.**

LevyPass is a daily digital levy pass prototype for Keke, Okada, and Korope drivers in Lagos. Pay once in the morning, show your plate/QR pass, and drive without double payment or roadside arguments.

- **Live Prototype:** https://levypass-nine.vercel.app/
- **GitHub Repo:** https://github.com/SGTTW/levypass
- **Built for:** The AI Academy Nigeria Ideathon 2026

## The Problem (Root Cause)

It is not the levy itself; it is **proof of payment**. Paper tickets tear and chalk marks wipe off, so collectors don't believe drivers and drivers pay multiple times a day. Arguments block traffic and cost commuters time.

## How It Works

1. Driver buys a daily pass via App, WhatsApp, or USSD (levy + ₦30 LevyPass fee).
2. Collector checks plate/QR in seconds → clear **PAID** or **NOT PAID**.
3. Union gets one clean reconciliation record separating union levy from platform fee.

## Working Demo Tabs

- **Driver:** Buy a sample pass
- **Collector:** Verify a plate (`KTU 88 BJ`, `APP 204 XY`, `EKY 777 ZZ`)
- **Union:** View Mushin zone records + CSV copy
- **Commuter:** Estimate daily/monthly minutes lost at levy stops

_Demo prototype only. No live money is moving._

## What is in the prototype

- Landing page that explains the problem, the three steps, and the benefit to commuters and private car owners
- Clear split between the park levy and the LevyPass fee (₦30)
- Demo with Driver, Collector, Union and Commuter views
- Pilot sign-up form

## Not built yet

Real payments, USSD, WhatsApp bot, offline checks, camera plate and QR reading, and a backend. The demo data lives in the browser only.

## Run it

Open `index.html` in a browser, or serve the folder:

    npx serve .

## Settings

At the top of `js/app.js`, `CFG` holds two optional values:

- `WHATSAPP`: your number in international format (for example `23480...`) to show a WhatsApp link after sign-up
- `SURVEY`: your survey link, to show the survey button

## Structure

    index.html
    css/styles.css
    js/app.js
    assets/   logo files
