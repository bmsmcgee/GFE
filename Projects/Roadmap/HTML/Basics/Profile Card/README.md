
# Profile Card

A responsive profile card built as part of the GreatFrontEnd Projects HTML Basics roadmap.

## Overview

The profile card displays a profile image, name, job title, biography, contact link and social media links. The implementation follows the provided reference designs and style guide.

## Live Demo

[View Profile Card](https://bmsmcgee.github.io/GFE/Projects/Roadmap/HTML/Basics/Profile%20Card/)

## Tech Stack

- HTML5
- CSS3
- Google Fonts (Noto Sans)
- Inline SVG icons
- GitHub Pages

## Features

- Semantic HTML structure
- Responsive layout using CSS Flexbox
- Fluid card width with a maximum width of 340px
- Content-driven card height
- Accessible labels for icon-only links
- Hover and keyboard focus states
- Responsive attribution positioning
- Optimized Google Fonts request

## Performance

Lighthouse results from local mobile testing:

| Category       | Score |
| -------------- | ----: |
| Performance    |   100 |
| Accessibility  |   100 |
| Best Practices |    77 |
| SEO            |    91 |

The original profile image was retained due to its small file size. The Google Fonts request was restricted to the four font weights used by the project, resulting in a single WOFF2 download.

## Testing

- Desktop: 1440 × 768px
- Tablet: 768 × 1024px
- Mobile: 375 × 812px
- Small mobile: 320 × 568px
- Browser zoom at 200%
- Keyboard navigation
- Chrome, Safari and Firefox

## Running Locally

Open `index.html` in a browser or use the Live Server extension in VS Code.

No dependencies, build tools or JavaScript are required.

## Notes

- Contact and social media links use placeholder destinations.
- Design measurements were estimated from the provided reference images and style guide.
- Lighthouse results were obtained locally. 
- Automated accessibility testing does not establish full WCAG compliance.

## Acknowledgements

- [GreatFrontEnd Projects](https://www.greatfrontend.com/projects) — Challenge and design assets
- [Remix Icon](https://remixicon.com/) — Icon resource
- [Google Fonts](https://fonts.google.com/) — Noto Sans typography

## Author

[Brandon McGee](https://github.com/bmsmcgee)
