# ![Yudhi Adinata, full-stack and mobile developer](docs/portfolio.png)

[yudnata.tech](https://yudnata.tech/) · [CV (PDF)](public/assets/resume.pdf) · [LinkedIn](https://linkedin.com/in/yudnata)

I live in Denpasar, Bali, and study Information Technology at Udayana University. I work part-time at Viskal and build web and mobile apps for PLEY as a freelancer.

## Selected projects

- [Smart Campus Assistant](https://github.com/yudnata/smart-campus-assistant) lets students ask questions by voice and check the answers against university documents. I co-authored [a paper on how the app finds relevant passages](https://doi.org/10.1109/ICoDSA71861.2026.11754760).
- [GIS Budaya Bali](https://github.com/yudnata/geographical-system-project) maps cultural heritage sites across Bali. Contributors can suggest places and submit documentation for review.
- [Notvas](https://github.com/yudnata/notvas) is a Windows app I’m building in Rust. It keeps sketches, notes and checklists together on your computer.

## About the site

I built the portfolio as one scrolling page with Next.js 16, React 19 and TypeScript. You can filter the [project gallery](components/ui/ProjectGallery.tsx) by category, then swipe through the projects or use the arrow keys.

Two CSS gradients draw the grid. An [SVG mask](app/HomeContent.tsx) traces my name one letter at a time, and the [paper plane](components/ui/Flight.tsx) follows the scroll position. Both animations respect the reduced motion setting on your device.

## Run locally

Use Node.js 20.9 or later and npm.

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` to check the code. To preview the production build, run `npm run build` followed by `npm start`.

## Updating the portfolio

| Content | Where to edit |
| --- | --- |
| Page sections and navigation | [app/page.tsx](app/page.tsx) and [data/navigation.ts](data/navigation.ts) |
| Projects, education and social links | [data/index.ts](data/index.ts) |
| Profile, technical skills, work, research and organizations | [data/resume.ts](data/resume.ts) |
| Spoken languages and flags | [app/skills/SkillsContent.tsx](app/skills/SkillsContent.tsx) |
| Fonts, colors and grid | [app/layout.tsx](app/layout.tsx) and [styles/globals.css](styles/globals.css) |
| CV, portraits and project screenshots | [public/assets](public/assets/) |
