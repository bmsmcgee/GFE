# Navbar Component

A responsive navigation component built as part of the
GreatFrontEnd Projects HTML Basics roadmap.

## Overview

This project focuses on building a responsive and accessible
navigation component using vanilla HTML, CSS, and JavaScript.
The navigation adapts to desktop, tablet, and mobile layouts
based on the available viewport width.

## Live Demo

[View live project](https://bmsmcgee.github.io/GFE/Projects/Roadmap/HTML/Basics/Navbar%20Component/)

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Google Fonts (Noto Sans)
- Remix Icon
- GitHub Pages

## Features

- Responsive desktop, tablet, and mobile navigation.
- Animated mobile slideout menu with a backdrop.
- Hover, focus, and disabled action styles.
- Keyboard navigation and focus trapping.
- Escape key and backdrop dismissal.
- Automatic keyboard focus restoration.
- Background interaction and scroll locking.
- Reduced-motion accessibility support.
- Automatic menu dismissal when switching to desktop.

## Project Structure

```text
Navbar Component/
├── css/
│   └── style.css
├── designs/
├── img/
├── js/
│   └── index.js
├── index.html
└── README.md
```

## Running Locally

Open the project in VS Code and launch `index.html` using
the Live Server extension.

No additional dependencies or build steps are required.

## Testing

The component was manually tested in:

- Google Chrome
- Mozilla Firefox
- Apple Safari

Additional testing included keyboard navigation, responsive
breakpoints, animation edge cases, reduced-motion preferences,
and browser zoom at 200%.

## Lighthouse Results

Mobile audit performed locally using Chrome DevTools.

| Category       | Score |
| -------------- | ----: |
| Performance    |    99 |
| Accessibility  |    98 |
| Best Practices |    77 |
| SEO            |    91 |

## Lessons Learned

- Managing responsive navigation with CSS media queries.
- Coordinating CSS transitions with JavaScript.
- Managing keyboard focus within a modal interface.
- Using the inert attribute to prevent background interaction.
- Handling completed and cancelled animations.
- Respecting user accessibility preferences.
- Separating component behaviour from presentation.

## Acknowledgements

- [GreatFrontEnd Projects](https://www.greatfrontend.com/projects)
- [Remix Icon](https://remixicon.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [W3C Accessibility Guidelines](https://www.w3.org/WAI/)

## Author

Brandon McGee

[GitHub](https://github.com/bmsmcgee) |
[GreatFrontEnd](https://www.greatfrontend.com/projects/u/bmsmcgee)