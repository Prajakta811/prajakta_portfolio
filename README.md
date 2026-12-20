# prajakta-portfolio

My personal portfolio: [prajakta-portfolio-ten.vercel.app](https://prajakta-portfolio-ten.vercel.app)

Built with Next.js and plain CSS. No UI library, no animation library.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| What | Where |
| --- | --- |
| Name, contact links, experience, education, skills | `app/data/profile.ts` |
| Projects (text, stack, screenshots) | `app/data/projects.ts` |
| Home page | `app/page.tsx` |
| Project pages | `app/projects/[slug]/page.tsx` |
| All styles | `app/globals.css` |
| Screenshots (web-sized JPGs) | `public/work/<project>/` |
| Resume source | `resume/resume.html` |
| Resume PDF (what the site links to) | `public/resume/prajakta-shinde-resume.pdf` |

To add a project, add an entry to `projects.ts` and drop its screenshots in `public/work/<slug>/`.

## Updating the resume

Edit `resume/resume.html`, then rebuild the PDF with Chrome:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer \
  --print-to-pdf=public/resume/prajakta-shinde-resume.pdf "file://$PWD/resume/resume.html"
```

(Or open the HTML in Chrome, Print, Save as PDF, Margins: Default, Headers and footers off.)

## Screenshots

Full-size originals go in `screenshots-original/`. That folder is git-ignored and never deployed.
The site only uses the smaller copies in `public/work/`.
