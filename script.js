// ====== Toast Notification & Live Timer ======
document.addEventListener("DOMContentLoaded", () => {
  const toast = document.querySelector(".toast");
  const liveTimeEl = document.getElementById("live-time");

  // Show toast after page launch
  if (toast) {
    setTimeout(() => {
      toast.classList.add("show");

      setTimeout(() => {
        toast.classList.remove("show");
      }, 4000);
    }, 1500);
  }

  // ====== Live Running Timer ======
  if (liveTimeEl) {
    const startTime = performance.now(); // initial timestamp
    function updateTime() {
      const currentTime = performance.now();
      const elapsed = currentTime - startTime; // in milliseconds
      liveTimeEl.textContent = `${elapsed.toFixed(3)} ms`;
      requestAnimationFrame(updateTime); // smooth 60fps update
    }
    updateTime();
  }
});


// ====== Contact Form Validation (Optional if you have contact page) ======
const form = document.querySelector("form[data-testid='test-contact-form']");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.querySelector("[data-testid='test-contact-name']");
    const email = document.querySelector("[data-testid='test-contact-email']");
    const subject = document.querySelector("[data-testid='test-contact-subject']");
    const message = document.querySelector("[data-testid='test-contact-message']");
    const successMsg = document.querySelector("[data-testid='test-contact-success']");

    // Clear old errors
    document.querySelectorAll(".error").forEach((el) => el.remove());

    let valid = true;

    if (!name.value.trim()) {
      showError(name, "Full name is required.", "test-contact-error-name");
      valid = false;
    }

    if (!email.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
      showError(email, "Enter a valid email address.", "test-contact-error-email");
      valid = false;
    }

    if (!subject.value.trim()) {
      showError(subject, "Subject is required.", "test-contact-error-subject");
      valid = false;
    }

    if (!message.value.trim() || message.value.length < 10) {
      showError(message, "Message must be at least 10 characters.", "test-contact-error-message");
      valid = false;
    }

    if (valid) {
      successMsg.textContent = "✅ Message sent successfully!";
      successMsg.style.display = "block";
      form.reset();

      setTimeout(() => {
        successMsg.style.display = "none";
      }, 3000);
    }
  });
}

function showError(input, message, testid) {
  const error = document.createElement("p");
  error.classList.add("error");
  error.setAttribute("data-testid", testid);
  error.textContent = message;
  error.style.color = "red";
  error.style.fontSize = "0.9rem";
  error.style.marginTop = "5px";
  input.insertAdjacentElement("afterend", error);
  input.setAttribute("aria-describedby", testid);
}
