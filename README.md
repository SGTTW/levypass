# LevyPass

A daily digital levy pass for Keke Napep, Okada and Korope drivers in Lagos. Pay once in the morning, show a plate-linked pass, and drive without paying twice.

This is a prototype built for The AI Academy Nigeria Ideathon 2026. It is not a live payment service.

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
