# Uzoge Charles Kesena — Portfolio

Personal portfolio of **Uzoge Charles Kesena**, Frontend Developer & UI/UX Designer.
Built with React + Vite, plain CSS and no other runtime dependencies.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev      # opens a dev server at http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Update your details

Everything you'll want to change lives in two files:

| File | What's in it |
| --- | --- |
| `src/data/site.js` | Name, title, intro, availability badge, **email**, GitHub, **LinkedIn**, **CV link** |
| `src/data/content.js` | Services, projects, skills and the experience/education timeline |

- **Email:** set `email` and the contact form will open the visitor's email app addressed to you. Until then the form validates but clearly says it can't send yet.
- **LinkedIn:** set `linkedin` and the icon appears in the contact section and footer.
- **CV:** put your PDF at `public/cv.pdf` and set `cvUrl: "/cv.pdf"`. The hero button switches from "Request my CV" to "View CV", which opens it in a new tab.
- **Timeline:** replace each placeholder entry with your real education, training, certificates and experience, and set `placeholder: false`.
- **Henry's Art:** when the site is live, set its `live` URL and add a screenshot to `public/projects/` as its `image`.

Project screenshots are in `public/projects/` and your photo is `public/images/charles.webp`.

## Deploy to Vercel

The GitHub repo is connected to Vercel, so **every push to `main` redeploys automatically**.

To deploy a fresh copy elsewhere: import the repo at [vercel.com/new](https://vercel.com/new). Vercel detects Vite
automatically (build command `npm run build`, output folder `dist`).

If you use a custom domain, update the site address in the SEO tags in `index.html`.

## Update the CV

The downloadable CV is `public/Uzoge-Charles-CV.pdf`, generated from `cv-source/cv.html`.

1. Edit the text in `cv-source/cv.html` (open it in a browser to preview).
2. Run `node cv-source/build-cv.mjs` to regenerate the PDF (needs Google Chrome installed).
3. Commit and push — Vercel redeploys with the new CV.
