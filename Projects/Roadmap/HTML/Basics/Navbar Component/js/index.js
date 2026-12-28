// References the hamburger button responsible for opening the mobile menu.
const menuToggle = document.querySelector(".navbar-menu-toggle");

// References the button responsible for closing the mobile menu.
const menuClose = document.querySelector(".mobile-menu-close");

// References the mobile navigation panel using its unique ID.
const mobileMenu = document.getElementById("mobile-menu");

// References the backdrop displayed behind the mobile navigation panel.
const menuBackdrop = document.querySelector(".mobile-menu-backdrop");

// References the underlying header and desktop/mobile navbar.
const siteHeader = document.querySelector(".site-header");

// References the navbar logo for restoring focus in the desktop layout.
const navbarLogo = siteHeader.querySelector(".navbar-logo");

// References the credits containing additional interactive links.
const credits = document.querySelector(".credits");

// Selects the interactive links and enabled buttons within the mobile menu.
const focusableElements = mobileMenu.querySelectorAll(
  "a[href], button:not([disabled])",
);

// Identifies the first focusable element within the mobile menu.
const firstFocusableElement = focusableElements[0];

// Identifies the last focusable element within the mobile menu.
const lastFocusableElement = focusableElements[focusableElements.length - 1];

// Monitors the breakpoint at which desktop navigation becomes visible.
const desktopBreakpoint = window.matchMedia("(min-width: 1024px)");

// Opens the mobile navigation menu and updates its accessibility state.
const openMenu = () => {
  // Reveals the backdrop behind the mobile menu
  menuBackdrop.hidden = false;

  // Reveals the mobile navigation panel.
  mobileMenu.hidden = false;

  // Forces the browser to calculate the panel's initial offscreen layout.
  mobileMenu.getBoundingClientRect();

  // Applies the open state, triggering the slideout transition.
  mobileMenu.classList.add("is-open");

  // Communicates the expanded navigation state to assistive technologies.
  menuToggle.setAttribute("aria-expanded", "true");

  // Moves keyboard focus into the mobile menu when it opens.
  menuClose.focus();

  // Prevents interaction with the underlying navbar while the menu is open.
  siteHeader.inert = true;

  // Prevents interaction with the credits and their links.
  credits.inert = true;

  // Prevents the underlying page from scrolling while the modal menu is open.
  document.body.style.overflow = "hidden";
};

// Initiates the mobile menu's closing animation.
const closeMenu = () => {
  // Prevents duplicate closing requests if already closing or closed.
  if (!mobileMenu.classList.contains("is-open")) return;

  // Removes the open state, triggering the slideout transition.
  mobileMenu.classList.remove("is-open");

  // Retrieves the active animations and CSS transitions on the panel.
  const animations = mobileMenu.getAnimations();

  // Immediately finalizes closing if no animation is running.
  if (animations.length === 0) {
    finishClosingMenu();
    return;
  }

  // Waits for all active animations to finish or be cancelled.
  Promise.allSettled(animations.map((animation) => animation.finished)).then(
    () => {
      // Prevents duplicate cleanup or closing a reopened menu.
      if (mobileMenu.hidden || mobileMenu.classList.contains("is-open")) return;

      // Finalizes closing regardless of whether the animation completed.
      finishClosingMenu();
    },
  );
};

// Restores the page's interaction and accessibility state after closing.
const finishClosingMenu = () => {
  // Communicates the collapsed navigation state to assistive technologies.
  menuToggle.setAttribute("aria-expanded", "false");

  // Restores interaction with the underlying navbar.
  siteHeader.inert = false;

  // Restores interaction with the credits and their links.
  credits.inert = false;

  // Removes the temporary scroll lock.
  document.body.style.overflow = "";

  // Restores keyboard focus to an element visible in the current layout.
  if (desktopBreakpoint.matches) {
    // Focuses the desktop navbar logo when the hamburger button is hidden.
    navbarLogo.focus();
  } else {
    // Returns focus to the hamburger button on tablet and mobile devices.
    menuToggle.focus();
  }

  // Removes the mobile menu from the rendered layout and tab order.
  mobileMenu.hidden = true;

  // Hides the backdrop behind the mobile menu.
  menuBackdrop.hidden = true;
};

// Opens the mobile navigation menu when the hamburger button is activated.
menuToggle.addEventListener("click", openMenu);

// Closes the mobile navigation menu when the close button is activated.
menuClose.addEventListener("click", closeMenu);

// Closes the mobile navigation menu when the user clicks outside the panel.
menuBackdrop.addEventListener("click", closeMenu);

// Handles keyboard interactions while the mobile menu is visible.
document.addEventListener("keydown", (event) => {
  // Ignores keyboard events when the mobile menu is hidden.
  if (mobileMenu.hidden) return;

  // Allows keyboard users to dismiss the mobile menu using Escape.
  if (event.key === "Escape") {
    closeMenu();
    return;
  }

  // Ignores remaining keyboard events unless Tab is pressed.
  if (event.key !== "Tab") return;

  // Wraps backward navigation from the first element to the last.
  if (event.shiftKey && document.activeElement === firstFocusableElement) {
    event.preventDefault();
    lastFocusableElement.focus();
  }

  // Wraps forward navigation from the last element to the first.
  else if (!event.shiftKey && document.activeElement === lastFocusableElement) {
    event.preventDefault();
    firstFocusableElement.focus();
  }
});

// Closes the mobile menu immediately when entering the desktop layout.
desktopBreakpoint.addEventListener("change", (event) => {
  // Ignores breakpoint changes unless entering desktop with a visible menu.
  if (!event.matches || mobileMenu.hidden) return;

  // Resets the visual state of the mobile menu.
  mobileMenu.classList.remove("is-open");

  // Immediately restores the page without waiting for the closing animation.
  finishClosingMenu();
});

// Prevents navigation when an action link is marked as disabled.
document.addEventListener("click", (event) => {
  // Identifies whether the clicked element belongs to a disabled action link.
  const disabledButton = event.target.closest('.button[aria-disabled="true"]');

  // Prevents the browser from following the disabled link.
  if (disabledButton) {
    event.preventDefault();
  }
});
