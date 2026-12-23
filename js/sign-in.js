(function () {
  const DEMO_PASSWORD = "kosal123";
  const SIGN_IN_DELAY_MS = 400;
  const MOBILE_PATTERN = /^[6-9]\d{9}$/;

  const DEMO_ACCOUNTS = {
    "9000000001": "Admin / Director",
    "9000000021": "Plant Manager",
    "9000000014": "Sales",
    "9000000017": "Box Operator",
    "9000000006": "Extruder Operator",
    "9000000002": "Store",
    "9000000009": "Dispatch",
    "9000000020": "Staff (attendance only)"
  };

  const form = document.getElementById("sign-in-form");
  const mobileInput = document.getElementById("mobile");
  const mobileError = document.getElementById("mobile-error");
  const passwordInput = document.getElementById("password");
  const toggleButton = document.getElementById("toggle-password");
  const toggleIcon = document.getElementById("toggle-password-icon");
  const messageBox = document.getElementById("form-message");
  const statusBox = document.getElementById("form-status");
  const submitButton = document.getElementById("submit");
  const tiles = document.querySelectorAll(".tile");

  let pendingSignIn = null;

  // Stand-in for the real sign-in call. Returns the demo role, or null when the details are wrong.
  function signIn(mobile, password) {
    if (password !== DEMO_PASSWORD) {
      return null;
    }
    return DEMO_ACCOUNTS[mobile] || null;
  }

  function showMessage(box, kind, iconId, text) {
    const message = document.createElement("p");
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");

    message.className = "message message--" + kind;
    icon.setAttribute("class", "icon");
    icon.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#" + iconId);
    icon.appendChild(use);
    message.appendChild(icon);
    message.appendChild(document.createTextNode(text));
    box.replaceChildren(message);
  }

  function clearMessages() {
    messageBox.replaceChildren();
    statusBox.replaceChildren();
  }

  function setMobileError(visible) {
    mobileError.hidden = !visible;
    if (visible) {
      mobileInput.setAttribute("aria-invalid", "true");
    } else {
      mobileInput.removeAttribute("aria-invalid");
    }
  }

  function validateMobile() {
    const valid = MOBILE_PATTERN.test(mobileInput.value);
    setMobileError(!valid);
    return valid;
  }

  function finishSignIn(role) {
    showMessage(statusBox, "success", "i-shield-check", "Signed in as " + role);
  }

  function cancelPendingSignIn() {
    if (pendingSignIn === null) {
      return;
    }
    window.clearTimeout(pendingSignIn);
    pendingSignIn = null;
    submitButton.disabled = false;
  }

  function handleSubmit(event) {
    event.preventDefault();
    cancelPendingSignIn();
    clearMessages();

    if (!validateMobile()) {
      mobileInput.focus();
      return;
    }

    const mobile = mobileInput.value;
    const password = passwordInput.value;

    submitButton.disabled = true;
    pendingSignIn = window.setTimeout(function () {
      const role = signIn(mobile, password);
      pendingSignIn = null;
      submitButton.disabled = false;
      passwordInput.value = "";

      if (role) {
        finishSignIn(role);
        return;
      }

      showMessage(messageBox, "error", "i-warning", "Wrong mobile number or password");
      passwordInput.focus();
    }, SIGN_IN_DELAY_MS);
  }

  function handleTile(event) {
    const mobile = event.currentTarget.getAttribute("data-mobile");
    const role = signIn(mobile, DEMO_PASSWORD);

    cancelPendingSignIn();
    clearMessages();
    mobileInput.value = mobile;
    passwordInput.value = "";
    setMobileError(false);
    if (role) {
      finishSignIn(role);
    }
  }

  function handleToggle() {
    const show = passwordInput.type === "password";
    passwordInput.type = show ? "text" : "password";
    toggleButton.setAttribute("aria-pressed", String(show));
    toggleButton.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggleIcon.setAttribute("href", show ? "#i-eye-off" : "#i-eye");
  }

  function handleMobileInput() {
    const digits = mobileInput.value.replace(/\D/g, "");
    if (digits !== mobileInput.value) {
      mobileInput.value = digits;
    }
    messageBox.replaceChildren();
    if (!mobileError.hidden && MOBILE_PATTERN.test(digits)) {
      setMobileError(false);
    }
  }

  // Leaving the field flags it, except when focus moves to a demo tile: that tap fills the field,
  // and an error appearing first would shift the tiles away from the pointer.
  function handleMobileBlur(event) {
    const next = event.relatedTarget;
    if (next && next.closest(".tile")) {
      return;
    }
    validateMobile();
  }

  form.addEventListener("submit", handleSubmit);
  mobileInput.addEventListener("input", handleMobileInput);
  mobileInput.addEventListener("blur", handleMobileBlur);
  passwordInput.addEventListener("input", function () {
    messageBox.replaceChildren();
  });
  toggleButton.addEventListener("click", handleToggle);
  tiles.forEach(function (tile) {
    tile.addEventListener("click", handleTile);
  });
})();
