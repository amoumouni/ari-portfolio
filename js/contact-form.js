/* ==========================================
   ARI PORTFOLIO — CONTACT FORM
   Formspree AJAX Submission
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form.contact-form");
  const status = document.getElementById("contact-form-status");

  if (!form || !status) return;

  const submitButton = form.querySelector("button");
  const originalButtonText = submitButton.textContent;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Prevent duplicate submissions
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    // Hide previous messages
    status.hidden = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Form submission failed.");
      }

      // Clear form after successful submission
      form.reset();

      // Display branded success popup
      const successDialog = document.getElementById("contact-success-dialog");

      if (successDialog && typeof successDialog.showModal === "function") {
        successDialog.showModal();
      } else {
        // Fallback if the dialog is unavailable
        status.textContent =
          "Message Sent! Thank you for reaching out. " +
          "Your message has been received.";

        status.hidden = false;
      }
    } catch (error) {
      console.error("Contact form error:", error);

      // Preserve form contents so visitors can retry
      status.textContent =
        "Your message couldn't be sent. Please try again, " +
        "or contact me directly at ari@ariannalomaxmurphy.online.";

      status.hidden = false;
    } finally {
      // Restore the Submit button
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  });
});
