
# Testimonial Card

A responsive testimonial card built as part of the GreatFrontEnd Projects HTML and CSS roadmap.

The project focuses on semantic HTML, responsive design, accessibility, performance optimization, and handling real-world content variations without relying on external frameworks.

## Technologies

- HTML5
- CSS3
- CSS Flexbox
- Google Fonts (Noto Sans)
- WebP image format
- Git and GitHub

## Features

- Responsive card layout without media queries.
- Semantic and accessible HTML structure.
- Gradient background, rounded corners, and layered shadows.
- Circular profile image with preserved proportions.
- Consistent typography and visual hierarchy.
- Automatic truncation of long names and usernames.
- Wrapping of long, uninterrupted testimonial strings.
- Optimized image assets.
- Keyboard-accessible attribution links.

## Project Structure

```text
Testimonial Card/
├── css/
│   └── style.css
├── img/
│   ├── favicon.ico
│   ├── profile-thumbnail.png
│   └── profile-thumbnail.webp
├── designs/
├── index.html
└── README.md
```

## Getting Started

No dependencies or build tools are required.

1. Open the project directory in Visual Studio Code.
2. Install the Live Server extension by Ritwick Dey.
3. Open `index.html` using Live Server.

Alternatively, open `index.html` directly in a web browser.

## Stretch Goals

### Handling Long Strings

The component accommodates unusually long content without breaking its layout.

- Author names and usernames are truncated using an ellipsis.
- Testimonial content wraps naturally, including uninterrupted strings.
- The profile image maintains its dimensions regardless of text length.
- The card expands vertically to accommodate additional content.

### Performance Optimization

The original profile image was resized and converted from PNG to WebP using macOS image processing tools and Google's WebP encoder.

| Metric              | Original    | Optimized     |
| ------------------- | ----------- | ------------- |
| Image format        | PNG         | WebP          |
| Image dimensions    | 192 × 193px | Approx. 144px |
| File size           | 53 KiB      | 4.84 KiB      |
| File size reduction | —           | Approx. 91%   |

Additional optimizations include:

- Explicit HTML image dimensions to minimize layout shifts.
- Google Fonts requests restricted to required font weights.
- Font swapping to maintain text visibility during loading.
- No external JavaScript dependencies.
- No external CSS frameworks.

### Accessibility and Semantics

Accessibility considerations include:

- Native semantic HTML elements.
- Appropriate heading hierarchy.
- Decorative image alternative text to avoid redundant announcements.
- Relative font sizes using `rem`.
- Readable text colour contrast.
- Keyboard-accessible links.
- Native browser focus indicators.
- Avoidance of unnecessary ARIA attributes.

## Testing

### Responsive Design

The layout was manually tested at the following viewport sizes:

| Device       | Viewport     | Result |
| ------------ | ------------ | ------ |
| Desktop      | 1440 × 768px | Pass   |
| Mobile       | 375 × 812px  | Pass   |
| Small mobile | 320 × 812px  | Pass   |

### Content Stress Testing

| Test                                 | Result |
| ------------------------------------ | ------ |
| Extremely long author name           | Pass   |
| Extremely long username              | Pass   |
| Uninterrupted testimonial string     | Pass   |
| Profile image dimension preservation | Pass   |
| Keyboard navigation                  | Pass   |

### Lighthouse Results

The following results were recorded using Chrome Lighthouse in a local development environment with simulated mobile conditions.

| Category       | Score   |
| -------------- | ------- |
| Performance    | 100/100 |
| Accessibility  | 100/100 |
| Best Practices | 77/100  |
| SEO            | 91/100  |

#### Performance Metrics

| Metric                         | Result |
| ------------------------------ | ------ |
| First Contentful Paint (FCP)   | 1.5s   |
| Largest Contentful Paint (LCP) | 1.5s   |
| Speed Index (SI)               | 1.5s   |
| Total Blocking Time (TBT)      | 0ms    |
| Cumulative Layout Shift (CLS)  | 0      |

## Known Limitations

- Design measurements were visually approximated from the supplied reference images.
- Formal CSS validation was not performed.
- Browser zoom testing at 200% was not completed.
- Lighthouse Best Practices warnings were not fully investigated.
- Truncated names and usernames are not fully visible to sighted users.
- Lighthouse results represent local testing rather than production performance.

## Lessons Learned

This project provided practical experience with:

- Semantic HTML and accessibility.
- CSS Flexbox and responsive component design.
- The CSS box model.
- Relative typography units.
- Browser default styles.
- Text overflow, truncation, and wrapping.
- Flex item sizing and shrinking behaviour.
- Image compression and optimization.
- Browser developer tools and Lighthouse auditing.
- Incremental development and meaningful Git commits.

## Live Demo

[View the live Testimonial Card](https://bmsmcgee.github.io/GFE/Projects/Roadmap/HTML/Basics/Testimonial%20Card/)

## Author

**Brandon McGee**

Software Engineering Graduate

- [GreatFrontEnd Profile](https://www.greatfrontend.com/projects/u/bmsmcgee)

## Acknowledgements

Challenge and design assets provided by [GreatFrontEnd Projects](https://www.greatfrontend.com/projects).
