# Faisal Magdum — Mechanical Engineering Portfolio

A clean, multi-page static portfolio designed for **first-time readability** — built for both **full-time roles and freelance work**. Zero frameworks, zero build step, free to host anywhere.

## Pages Structure

- `index.html` (**Home**) — Clean introduction with **personal portrait photo**, **4 featured work projects**, **Skills**, **Career Timeline**, and direct **Get in Touch** email form (`faisalmagdum5@gmail.com`).
- `about.html` (**About**) — Background story, portrait photo, Career Experience timeline, earlier internships, and Full-Time vs. Flexible Engineering availability.
- `projects.html` (**Projects**) — Divided into two clear tabs/sections:
  - **Work Projects (4)** — Morphle Labs, Planys Technologies, M2NXT, PowerHandling (interactive SVG schematics + detail modal).
  - **Personal Projects (4)** — AI Desktop Companion, Kinetic Sand Art Machine (looping GIF), ESP32 RC Tracked Robot, Magdum Creations 3D-Printed Lamps & Planters.
- `skills.html` (**Skills**) — Full breakdown of Product Design & Development, CAD Design & Simulation, Design & Validation, Manufacturing & Prototyping, Education, Certifications, and Languages.

The top-bar **`Contact`** tab smoothly scrolls directly to the **Get in Touch** section on `index.html`.

The sticky top bar has **4 simple tabs (`About`, `Projects`, `Skills`, `Contact`)**, a theme switcher (**Light Drafting / Dark Blueprint**), and a **`Resume` button** (opens a printable resume summary right now, or downloads your PDF directly once configured).

## Quick Personalization Checklist

### 1. Add Your Personal Photo
Place a clean portrait photo at:
```text
assets/faisal-photo.jpg
```
It will automatically replace the placeholder frame on both the **Home** and **About** pages.

### 2. Automatic Email Form Delivery (FormSubmit)
Forms on both **Home** and **Contact** submit directly to `faisalmagdum5@gmail.com` using **FormSubmit** (`https://formsubmit.co/ajax/faisalmagdum5@gmail.com`) — zero backend server, zero signup, free.
- **One-time activation:** Once hosted online, submit one test message and click the **Activate Form** confirmation link emailed to `faisalmagdum5@gmail.com`. After that, every submission arrives straight in your inbox.

### 3. Add Your Resume PDF (Optional)
Drop your PDF at `assets/Faisal-Magdum-Resume.pdf` and set `resumeUrl: "./assets/Faisal-Magdum-Resume.pdf"` in `data.js`.

### 3. Replace Personal Project Concept Illustrations
Drop your real workshop photos or CAD renders into `assets/` using the same filenames:
- `assets/project-companion.jpg`
- `assets/project-sand-art.jpg`
- `assets/project-tracked-robot.jpg`
- `assets/project-lamps.jpg`

## Hosting for \$0/month

Since all 5 pages are pure static HTML/CSS/JS, host for free with HTTPS and custom domain support on **Cloudflare Pages** *(recommended)*, **GitHub Pages**, **Netlify**, or **Vercel**:

1. Push the `faisal-magdum-portfolio` folder to a GitHub repository.
2. Connect the repo in **Cloudflare Pages** (Framework preset: `None`, Build command: blank, Output directory: `/`) — or drag the folder directly into **Netlify Drop**.
3. *(Optional)* Attach a custom domain such as `faisalmagdum.com`.
