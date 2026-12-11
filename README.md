# Apple Homepage Replica

A recreation of Apple's homepage, developed as a school assignment focused on SVG graphics and their implementation in web development.

link: https://t1n3core.github.io/apple-logo-bezier/

## Features

- Responsive layout inspired by Apple's official homepage.
- Three different Apple logo implementations:
  - **PNG:** Loaded from `apple_logo.png`.
  - **Inline SVG:** Embedded directly into the HTML using the `<svg>` element.
  - **Canvas:** Drawn dynamically in JavaScript using the Canvas API and `bezierCurveTo()`.
- Interactive carousel with navigation dots.
- SweetAlert2 popups on all links and buttons, informing users that the website is only a homepage replica.
- Responsive design for desktop and mobile devices.

## Technologies

- HTML5
- CSS3
- JavaScript
- SVG
- HTML Canvas API
- [SweetAlert2](https://sweetalert2.github.io/)

## Project Structure

```text
apple-logo-bezier/
├── index.html
├── styles.css
├── script.js
└── apple_logo.png
```

| File | Description |
|---|---|
| `index.html` | Page structure and inline SVG logo |
| `styles.css` | Layout, styling and responsive design |
| `script.js` | Canvas logo, carousel functionality and SweetAlert2 interactions |
| `apple_logo.png` | Apple logo in PNG format |

## Purpose

The primary purpose of this project is to demonstrate different approaches to working with graphical assets on the web, particularly the use of SVG graphics.

It demonstrates how the same type of graphic can be incorporated into a website using an external PNG image, inline SVG markup, and programmatically generated Canvas paths.

## Disclaimer

This project is an educational, non-commercial recreation of Apple's homepage. It is not affiliated with, endorsed by, or associated with Apple Inc.

All Apple trademarks, logos and product imagery belong to their respective owners.
