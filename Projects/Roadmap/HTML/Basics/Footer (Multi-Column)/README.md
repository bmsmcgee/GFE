# Footer (Multi-Column)

A responsive newsletter subscription footer built as part of the GreatFrontEnd Projects HTML Basics roadmap.

## Overview

This project focuses on building a responsive and accessible newsletter subscription footer using vanilla HTML, CSS, and JavaScript.

The footer adapts to desktop, tablet, and mobile layouts based on the available viewport width. It includes client-side email validation, API integration, and interactive toast notifications.

## Live Demo

[View live project](<https://bmsmcgee.github.io/GFE/Projects/Roadmap/HTML/Basics/Footer%20(Multi-Column)/>)

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- GreatFrontEnd Newsletter API
- GitHub Pages

## Features

- Responsive mobile, tablet, and desktop layouts.
- Mobile-first styling using CSS Grid and Flexbox.
- Newsletter subscription form with client-side email validation.
- Asynchronous newsletter API integration.
- HTTP response and network error handling.
- Success and error toast notifications with automatic dismissal.
- Disabled button state during API requests.
- Keyboard navigation and visible focus indicators.
- Hover and interactive component states.
- Dynamic copyright year.

## Project Structure

```text
Footer (Multi-Column)/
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

Open the project in VS Code and launch `index.html` using the Live Server extension.

No additional dependencies or build steps are required.

## Testing

The component was manually tested using Google Chrome and Chrome DevTools.

Responsive testing included the following viewport sizes:

- 320 × 800 (Narrow mobile)
- 375 × 1016 (Mobile)
- 768 × 1024 (Tablet)
- 1024 × 768 (Desktop)
- 1440 × 1024 (Large desktop)

Additional testing included email validation, successful API submissions, network failure handling, keyboard navigation, focus indicators, hover states, disabled states, and toast notification dismissal.

## Lighthouse Results

Mobile audit performed locally using Chrome DevTools.

| Category       | Score |
| -------------- | ----: |
| Performance    |    99 |
| Accessibility  |    98 |
| Best Practices |    77 |
| SEO            |    91 |

## Lessons Learned

- Applying mobile-first principles to responsive layouts.
- Combining CSS Grid and Flexbox for adaptable component layouts.
- Managing CSS custom properties and responsive breakpoints.
- Using DOM manipulation and JavaScript event listeners.
- Implementing client-side validation with native browser APIs.
- Working with asynchronous JavaScript and the Fetch API.
- Handling HTTP responses and network failures.
- Managing UI states during asynchronous operations.
- Creating dynamic toast notifications and automatic dismissal.
- Improving accessibility through keyboard navigation and ARIA attributes.

## Acknowledgements

- [GreatFrontEnd Projects](https://www.greatfrontend.com/projects)
- [MDN Web Docs](https://developer.mozilla.org/)
- [W3C Accessibility Guidelines](https://www.w3.org/WAI/)

## Author

Brandon McGee

[GitHub](https://github.com/bmsmcgee) |
[GreatFrontEnd](https://www.greatfrontend.com/projects/u/bmsmcgee)
