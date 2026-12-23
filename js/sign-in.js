/* Kosal ERP sign-in. Demo only: there is no back-end, so sign-in is simulated in the browser. */
(() => {
  const DEMO_PASSWORD = "kosal123";
  const SIGN_IN_DELAY_MS = 600;
  const WRONG_CREDENTIALS = "Wrong mobile number or password";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const form = document.getElementById("sign-in-form");
  const mobile = document.getElementById("mobile");
  const password = document.getElementById("password");
  const toggle = document.getElementById("password-toggle");
  const submit = document.getElementById("submit");
  const alertBox = document.getElementById("form-alert");
  const status = document.getElementById("status");
  const mobileError = document.getElementById("mobile-error");
  const passwordError = document.getElementById("password-error");
  const tiles = Array.from(document.querySelectorAll(".tile"));

  const accounts = tiles.map((tile) => ({
    mobile: tile.dataset.mobile,
    role: tile.dataset.role,
    name: tile.dataset.name,
  }));

  let busy = false;

  function findAccount(number, pass) {
    if (pass !== DEMO_PASSWORD) {
      return null;
    }
    return accounts.find((account) => account.mobile === number) || null;
  }

  function setBusy(isBusy) {
    busy = isBusy;
    submit.disabled = isBusy;
    submit.textContent = isBusy ? "Signing in\u2026" : "Sign in";
    tiles.forEach((tile) => {
      tile.disabled = isBusy;
    });
  }

  function showFieldError(input, box, message) {
    box.textContent = message;
    box.hidden = false;
    input.setAttribute("aria-invalid", "true");
  }

  function clearFieldError(input, box) {
    box.textContent = "";
    box.hidden = true;
    input.removeAttribute("aria-invalid");
  }

  function warningIcon() {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    ["M12 3 2 20h20z", "M12 10v4M12 17.5v.01"].forEach((d) => {
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  function showBanner() {
    const banner = document.createElement("div");
    banner.className = "alert";
    banner.appendChild(warningIcon());
    const text = document.createElement("span");
    text.textContent = WRONG_CREDENTIALS;
    banner.appendChild(text);
    alertBox.replaceChildren(banner);
  }

  function clearFeedback() {
    alertBox.replaceChildren();
    status.textContent = "";
  }

  function validateMobile() {
    if (mobile.value.length === 0) {
      showFieldError(mobile, mobileError, "Enter your 10-digit mobile number");
      return false;
    }
    if (mobile.value.length < 10) {
      showFieldError(mobile, mobileError, "Mobile number must be 10 digits");
      return false;
    }
    clearFieldError(mobile, mobileError);
    return true;
  }

  function validatePassword() {
    if (password.value.length === 0) {
      showFieldError(password, passwordError, "Enter your password");
      return false;
    }
    clearFieldError(password, passwordError);
    return true;
  }

  function signIn(number, pass, onFailure) {
    clearFeedback();
    setBusy(true);
    window.setTimeout(() => {
      const account = findAccount(number, pass);
      setBusy(false);
      if (account) {
        status.textContent = `Signed in as ${account.role}`;
        return;
      }
      onFailure();
    }, SIGN_IN_DELAY_MS);
  }

  mobile.addEventListener("input", () => {
    const digits = mobile.value.replace(/\D/g, "").slice(0, 10);
    if (digits !== mobile.value) {
      mobile.value = digits;
    }
    clearFeedback();
    if (digits.length === 10) {
      clearFieldError(mobile, mobileError);
    }
  });

  mobile.addEventListener("blur", validateMobile);

  password.addEventListener("input", () => {
    clearFeedback();
    clearFieldError(password, passwordError);
  });

  toggle.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(show));
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggle.querySelector(".field__toggle-show").hidden = show;
    toggle.querySelector(".field__toggle-hide").hidden = !show;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (busy) {
      return;
    }
    const mobileOk = validateMobile();
    const passwordOk = validatePassword();
    if (!mobileOk) {
      mobile.focus();
      return;
    }
    if (!passwordOk) {
      password.focus();
      return;
    }
    signIn(mobile.value, password.value, () => {
      showBanner();
      password.value = "";
      password.focus();
    });
  });

  tiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      if (busy) {
        return;
      }
      clearFieldError(mobile, mobileError);
      clearFieldError(password, passwordError);
      signIn(tile.dataset.mobile, DEMO_PASSWORD, showBanner);
    });
  });
})();
