<div align="center">

# GAYATHRI P

### AI & ML Enthusiast · B.Tech Information Technology

*A slide-style portfolio: off-white slides, black type, one red circle.*

[![HTML](https://img.shields.io/badge/HTML5-0d0d0d?style=for-the-badge&logo=html5&logoColor=e3170a)](#)
[![CSS](https://img.shields.io/badge/CSS3-0d0d0d?style=for-the-badge&logo=css3&logoColor=e3170a)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-0d0d0d?style=for-the-badge&logo=javascript&logoColor=e3170a)](#)
[![No build](https://img.shields.io/badge/No%20build%20step-e3170a?style=for-the-badge)](#)

**[LinkedIn](https://www.linkedin.com/in/gayathri1503)** &nbsp;·&nbsp; **[GitHub](https://github.com/Gayathri-0315)** &nbsp;·&nbsp; **[Mail](mailto:gayathrilalitha0315@gmail.com)**

</div>

---

## What's inside

| # | Slide | What it shows |
|---|-------|---------------|
| 0 | **Intro** | Red "PORTFOLIO" that blurs in, then smears into the next slide |
| 1 | **Know me professionally** | Name, one-line pitch, résumé download |
| 2 | **Education & skills** | KGiSL Institute of Technology, achievements, skills |
| 3 | **Portfolio map** | Five projects, click any one to jump to it |
| 4 | **ShowUp** (2 slides) | Campus events app that knows when students are free |
| 5 | **Voice Assistant** | Talk to it, it talks back |
| 6 | **LLM – Mistral Style** | A language model built from zero in PyTorch |
| 7 | **Mini-GPT** | A tiny GPT, written by hand |
| 8 | **AI Chatbot with JSON Memory** | A chatbot that remembers you |
| 9 | **Contact** | LinkedIn, GitHub, mail, résumé |

## How to move around

| Input | Action |
|-------|--------|
| Scroll, `↓` `→` `Space`, swipe left | Next slide |
| Scroll up, `↑` `←`, swipe right | Previous slide |
| `Home` / `End` | First / last slide |
| Arrow buttons under the screen | Previous / next |
| Click a number on the map | Jump to that project |

Every slide has its own link, for example `…/#showup` or `…/#contact`.

## Project structure

```text
portfolio/
├── index.html                  # all slides
├── style.css                   # layout, type, motion
├── script.js                   # navigation, transitions, settings
├── assets/
│   └── Gayathri_P_Resume.pdf   # the résumé download
└── README.md
```

## Run it locally

Open `index.html` in any browser. Or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Publish on GitHub Pages

1. Create a new repository, for example `portfolio`.
2. Upload **everything**, including the `assets` folder, or the résumé button will have nothing to download.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`, and click **Save**.
5. After a minute your site is live at:

```text
https://gayathri-0315.github.io/portfolio/
```

> Name the repository `gayathri-0315.github.io` to serve it at `https://gayathri-0315.github.io/` instead.

## Make it yours

Everything you may want to change is in the first lines of **`script.js`**.

```js
const REPOS = {
  showup:  '',   // 'https://github.com/Gayathri-0315/showup'
  voice:   '',
  llm:     '',
  gpt:     '',
  chatbot: ''
};
const PORTRAIT = '';   // 'assets/portrait.png'
```

| Setting | What it does |
|---------|--------------|
| `REPOS` | Each project's GitHub button opens that repo. While empty, it opens your profile. |
| `PORTRAIT` | A cut-out PNG with a transparent background replaces the "G" monogram in the red circle. |
| `assets/Gayathri_P_Resume.pdf` | Replace the file, keeping the name, to update the download. |

## Design notes

| | |
|---|---|
| **Colors** | Paper `#efeee9` · Ink `#0d0d0d` · Red `#e3170a` · Gold `#ffc61a` |
| **Fonts** | [Anton](https://fonts.google.com/specimen/Anton) for headlines, [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) for text, [Mrs Saint Delafield](https://fonts.google.com/specimen/Mrs+Saint+Delafield) for the script lines |
| **Motion** | Blur-and-smear slide transitions, staggered text entrances, a light 3D tilt that follows the mouse on desktop |
| **Accessibility** | Keyboard navigation, visible focus, and reduced motion is respected |
| **Layouts** | A 16:9 slide on desktop, a tall stacked layout on phones |

Fonts load from Google Fonts, so the first visit needs an internet connection.

---

<div align="center">

**Gayathri P** · KGiSL Institute of Technology · 2025 – 2029

*Built to be read in under two minutes.*

</div>
