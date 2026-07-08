# 🚩 Shivaji Sena Youth — Ganesh Utsav Dubbak

Official website celebrating 8 years of Ganesh Chaturthi & Navratri celebrations in Dubbak.

## 🌐 Deploy to GitHub Pages (one time, ~5 minutes)

1. Create a free account at [github.com](https://github.com) (if you don't have one).
2. Create a **new repository** named `shivaji-sena-ganesh` (Public).
3. Upload all files/folders from this project (`index.html`, `css/`, `js/`, `assets/`, `README.md`) — you can drag-and-drop on the GitHub website.
4. Go to **Settings → Pages → Branch: main → / (root) → Save**.
5. Your site goes live at: `https://<your-username>.github.io/shivaji-sena-ganesh/`

## 🎵 Add real devotional music

Put an MP3 (Ganesh aarti / shehnai) at:
```
assets/audio/aarti.mp3
```
Until then the site plays a soft synthesized temple ambience (tanpura drone + bells).

## 📸 Add photos

- **Gallery:** put images in `assets/gallery/` and in `index.html` replace each
  `<div class="g-ph">…</div>` inside the gallery with `<img src="assets/gallery/1.jpg" alt="...">`
- **Timeline (per-year photos):** replace each `<div class="tl-photo">Photo — coming soon</div>`
  with `<div class="tl-photo"><img src="assets/gallery/2018.jpg" alt="2018"></div>`
- **UPI QR:** save your QR as `assets/upi-qr.png` and replace the `qr-placeholder` div
  with `<img src="assets/upi-qr.png" alt="UPI QR">`. Also edit the UPI ID and phone number.

## ✏️ Edit content

Everything is in `index.html` — team member names, yearly timeline stories, event
descriptions, contact details. The countdown date is in `js/main.js`
(`chaturthiDates` — update each year per panchangam).

## 🛠 Tech

Pure static site (no build step): GSAP + ScrollTrigger, Lenis smooth scroll,
Swiper.js gallery, Howler.js audio, custom canvas petal/ember particles.

గణపతి బప్పా మోరయా! 🐘🪔
