# Sushant Rawat Portfolio

React + Vite portfolio with the existing design and functionality.

## Run locally

Use Node.js 22.12+ (Node 24 recommended).

```sh
cd "portfolio website"
npm install
npm run dev
```

In a second terminal, start the contact API:

```sh
npm run start:server
```

Open the localhost URL printed in the terminal. Use Vite instead of opening index.html directly or using Live Server.

## Folder structure

```text
public/resume.pdf
src/
  components/
    Header.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Experience.jsx
    Contact.jsx
    ContactForm.jsx
    Footer.jsx
  data/skills.js
  hooks/useReveal.js
  styles/index.css
  App.jsx
  main.jsx
tests/portfolio.spec.js
.env.example
.gitignore
index.html
package.json
package-lock.json
playwright.config.js
vite.config.js
```

Edit section content in src/components, skills in src/data/skills.js, and styles in src/styles/index.css. Replace public/resume.pdf to update both downloads. Header and ContactForm use React state; effects clean up browser listeners and observers.

## Contact form

The contact form sends messages through the Express API. Set `EMAIL_USER` and a valid Gmail App Password in `.env` before starting the API. Do not use your normal Gmail password or expose these values in frontend/Vite variables.

Existing content and placeholders are preserved, including the email address, project links, and experience placeholder.

## Build and test

```sh
npm run build
npm run preview
npm test
```

Deploy dist/ to a static host. Relative asset paths support subdirectory hosting. Tests use Microsoft Edge via Playwright and never send real contact messages. On other systems remove channel: 'msedge' from playwright.config.js and run npx playwright install chromium.
