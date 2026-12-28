// References the newsletter subscription form.
const newsletterForm = document.querySelector(".newsletter-form");

// References the email input used for newsletter registration.
const emailInput = document.querySelector(".newsletter-input");

// References the element responsible for displaying email validation errors.
const newsletterError = document.querySelector(".newsletter-error");

// References the button responsible for submitting the newsletter form.
const newsletterButton = document.querySelector(".newsletter-button");

// References the toast notification used to communicate subscription results.
const newsletterToast = document.querySelector(".newsletter-toast");

// References the element responsible for displaying the copyright year.
const copyrightYear = document.getElementById("copyright-year");

// Stores the API endpoint responsible for newsletter subscriptions.
const NEWSLETTER_API_URL =
  "https://www.greatfrontend.com/api/projects/challenges/newsletter";

// Stores the timeout responsible for automatically dismissing toast notifications.
let toastTimeout;

// Retrieves the current year from the browser's date.
const currentYear = new Date().getFullYear();

// Updates the copyright year displayed in the footer.
copyrightYear.textContent = currentYear;

// Validates the email address using the browser's built-in email validation.
const validateEmail = () => {
  // Checks whether the email input satisfies its HTML validation constraints.
  if (emailInput.validity.valueMissing) {
    return "Email address is required";
  }

  // Checks whether the email input matches the expected email format.
  if (emailInput.validity.typeMismatch) {
    return "Please enter a valid email address";
  }

  // Returns an empty string when the email address is valid
  return "";
};

// Displayes the validation error and updates the input's accessibility state.
const displayEmailError = (message) => {
  // Displays the supplied validation message beneath the email input.
  newsletterError.textContent = message;

  // Marks the email input as invalid for assistive technologies.
  emailInput.setAttribute("aria-invalid", "true");
};

// Clears the validation error and restores the input's default accessibility state.
const clearEmailError = () => {
  // Removes the existing validation message.
  newsletterError.textContent = "";

  // Removes the invalid state from the email input.
  emailInput.removeAttribute("aria-invalid");
};

// Revalidates the email address whenever the user leaves the input.
emailInput.addEventListener("blur", () => {
  // Retrieves the current validation error, if one exists.
  const errorMessage = validateEmail();

  // Displays the validation error when the input is invalid.
  if (errorMessage) {
    displayEmailError(errorMessage);
    return;
  }

  // Clears any previous validation error when the input is invalid.
  clearEmailError();
});

// Handles newsletter form submissions.
newsletterForm.addEventListener("submit", (event) => {
  // Prevents the browser from reloading the page when the form is submnitted.
  event.preventDefault();

  // Retrieves any validation error associated with the email input.
  const errorMessage = validateEmail();

  // Displays the validation error and stops submission if the email is invalid.
  if (errorMessage) {
    displayEmailError(errorMessage);
    return;
  }

  // Clears and previous validation error when the email is valid.
  clearEmailError();

  // Submits the validated email address to the newsletter API.
  submitNewsletter(emailInput.value);
});

const displayToast = (status, message) => {
  // Creates the status label element.
  const statusElement = document.createElement("span");

  // Creates the notification message element.
  const messageElement = document.createElement("span");

  // Applies the appropriate CSS classes to both elements.
  statusElement.classList.add("newsletter-toast-status");
  messageElement.classList.add("newsletter-toast-message");

  // Sets the notification content.
  statusElement.textContent = status;
  messageElement.textContent = message;

  // Applies the appropriate success or error styling to the toast.
  newsletterToast.className = `newsletter-toast newsletter-toast--${status.toLowerCase()}`;

  // Replaces any existing notification with the new notification elements.
  newsletterToast.replaceChildren(statusElement, messageElement);

  // Clears any existing dismissal timer before starting a new one.
  clearTimeout(toastTimeout);

  // Automatically removes the notification after five seconds.
  toastTimeout = setTimeout(() => {
    newsletterToast.replaceChildren();
    newsletterToast.className = "newsletter-toast";
  }, 5000);
};

// Submits the validated email address to the newsletter API.
const submitNewsletter = async (email) => {
  // Disables the Subscribe button while the API request is processing.
  newsletterButton.disabled = true;

  try {
    // Sends the email address to the newsletter subscription endpoint.
    const res = await fetch(NEWSLETTER_API_URL, {
      // Specifies that the request will create a newsletter subscription.
      method: "POST",

      // Identifies the request body as JSON.
      headers: {
        "Content-Type": "application/json",
      },

      // Converts the email address into the JSON request body.
      body: JSON.stringify({ email }),
    });

    // Parses the server's JSON response.
    const data = await res.json();

    // Displays the success notification when the API request succeeds.
    if (res.ok) {
      displayToast("Success", data.message);
      emailInput.value = "";
      return;
    }

    // Displays the server-provided error when the API request fails.
    displayToast(
      "Error",
      data.error ||
        "Failed to subscribe. Please ensure your email is correct or try again later.",
    );
  } catch (error) {
    // Displays the server-provided error when the API request fails.
    displayToast(
      "Error",
      "Failed to subscribe. Please ensure your email is correct or try again later.",
    );
  } finally {
    // Re-enables the Subscribe button after the API request finishes.
    newsletterButton.disabled = false;
  }
};
