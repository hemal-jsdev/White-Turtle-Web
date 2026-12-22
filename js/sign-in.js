(function () {
  const form = document.querySelector(".sign-in__form");
  const mobile = document.getElementById("mobile");
  const password = document.getElementById("password");
  const toggle = document.querySelector(".field__toggle");
  const status = document.querySelector(".sign-in__status");
  const languageButtons = document.querySelectorAll(".language__option");

  const MOBILE_PATTERN = /^[6-9]\d{9}$/;

  function mobileError(value) {
    const digits = value.replace(/\s+/g, "").replace(/^\+91/, "");
    if (digits === "") return "Enter your mobile number";
    return MOBILE_PATTERN.test(digits) ? "" : "Enter a valid 10-digit mobile number";
  }

  function passwordError(value) {
    return value === "" ? "Enter your password" : "";
  }

  function showError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
    return message === "";
  }

  function validateMobile() {
    return showError(mobile, mobileError(mobile.value));
  }

  function validatePassword() {
    return showError(password, passwordError(password.value));
  }

  mobile.addEventListener("blur", validateMobile);
  password.addEventListener("blur", validatePassword);
  mobile.addEventListener("input", () => {
    if (mobile.hasAttribute("aria-invalid")) validateMobile();
  });
  password.addEventListener("input", () => {
    if (password.hasAttribute("aria-invalid")) validatePassword();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    const mobileValid = validateMobile();
    const passwordValid = validatePassword();
    if (!mobileValid) return mobile.focus();
    if (!passwordValid) return password.focus();
    status.textContent = "Sign in is not connected yet.";
  });

  toggle.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(show));
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      languageButtons.forEach((other) => {
        other.setAttribute("aria-pressed", String(other === button));
      });
    });
  });
})();
