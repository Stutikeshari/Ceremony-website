# Ananya & Aryan — Ring Ceremony Invitation Website

An ultra-premium, animated digital wedding invitation built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Framer Motion**.

## ✨ Features

- Full-screen animated envelope intro with a clickable wax seal
- Card slide-out reveal animation from the envelope
- Background music that begins on open, with a floating play/pause toggle
- Continuous falling rose petals across the entire site
- Hero section with parallax floral decorations
- Couple introduction cards
- Live countdown timer to the ceremony date
- Photo gallery with a lightbox viewer
- Family section
- Venue section with an embedded Google Map
- RSVP form with success state
- Fully responsive, glassmorphism panels, soft shadows, smooth scroll transitions
- Premium typography: **Cormorant Garamond** (body/serif) + **Great Vibes** (display script)
- Color palette: cream, sage green, blush pink, dusty rose, gold

## 🛠 Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🎵 Adding background music

Place an MP3 file at:

```
public/music/background.mp3
```

A soft instrumental / shehnai-style or acoustic piano track works beautifully. The audio is set to loop and starts automatically once the wax seal is clicked (this satisfies browser autoplay-after-gesture policies). The floating button bottom-right toggles play/pause anytime.

## 🖼 Images

The gallery currently uses royalty-free Unsplash images via remote URLs (configured in `next.config.js`). Replace the `src` values in `components/Gallery.js` with your own couple photos for a fully personalized result — simply drop images into `public/images/` and update the paths.

## ✏️ Customizing content

- **Names, date, venue**: search for "Ananya", "Aryan", "15th December 2026" and "The Leela Palace" across `components/` and update.
- **Countdown target**: edit `EVENT_DATE` in `components/Countdown.js`.
- **Family members**: edit the `families` array in `components/Family.js`.
- **Map location**: update the Google Maps embed `src` and the "Get Directions" link in `components/Venue.js`.
- **RSVP submission**: currently shows a thank-you state on submit. Wire `handleSubmit` in `components/RSVP.js` to your form backend (e.g. Formspree, Google Sheets API route) to collect real responses.

## 📁 Structure

```
app/
  layout.js       — fonts & metadata
  page.js         — assembles all sections
  globals.css     — palette, glass, petals, ornaments
components/
  EnvelopeIntro.js
  RosePetals.js
  MusicToggle.js
  Florals.js       — reusable SVG floral decorations
  Hero.js
  Couple.js
  Countdown.js
  Gallery.js
  Family.js
  Venue.js
  RSVP.js
  Footer.js        — also exports NavBar
```

Enjoy your celebration! 💍🌸
