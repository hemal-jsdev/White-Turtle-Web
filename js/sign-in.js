(function () {
  var DEMO_PASSWORD = "kosal123";
  var SIGN_IN_DELAY_MS = 400;
  var MOBILE_PATTERN = /^[6-9]\d{9}$/;

  var DEMO_ACCOUNTS = {
    "9000000001": "Admin / Director",
    "9000000021": "Plant Manager",
    "9000000014": "Sales",
    "9000000017": "Box Operator",
    "9000000006": "Extruder Operator",
    "9000000002": "Store",
    "9000000009": "Dispatch",
    "9000000020": "Staff (attendance only)"
  };

  var form = document.getElementById("sign-in-form");
  var mobileInput = document.getElementById("mobile");
  var mobileError = document.getElementById("mobile-error");
  var passwordInput = document.getElementById("password");
  var toggleButton = document.getElementById("toggle-password");
  var toggleIcon = document.getElementById("toggle-password-icon");
  var messageBox = document.getElementById("form-message");
  var statusBox = document.getElementById("form-status");
  var submitButton = document.getElementById("submit");
  var tiles = document.querySelectorAll(".tile");

  // Stand-in for the real sign-in call. Returns the demo role, or null when the details are wrong.
  function signIn(mobile, password) {
    if (password !== DEMO_PASSWORD) {
      return null;
    }
    return DEMO_ACCOUNTS[mobile] || null;
  }

  function showMessage(box, kind, iconId, text) {
    var message = document.createElement("p");
    var icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    var use = document.createElementNS("http://www.w3.org/2000/svg", "use");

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
    var valid = MOBILE_PATTERN.test(mobileInput.value);
    setMobileError(!valid);
    return valid;
  }

  function finishSignIn(role) {
    showMessage(statusBox, "success", "i-shield-check", "Signed in as " + role);
  }

  function handleSubmit(event) {
    event.preventDefault();
    clearMessages();

    if (!validateMobile()) {
      mobileInput.focus();
      return;
    }

    var mobile = mobileInput.value;
    var password = passwordInput.value;

    submitButton.disabled = true;
    window.setTimeout(function () {
      var role = signIn(mobile, password);
      submitButton.disabled = false;

      if (role) {
        passwordInput.value = "";
        finishSignIn(role);
        return;
      }

      passwordInput.value = "";
      showMessage(messageBox, "error", "i-warning", "Wrong mobile number or password");
      passwordInput.focus();
    }, SIGN_IN_DELAY_MS);
  }

  function handleTile(event) {
    var tile = event.currentTarget;
    var mobile = tile.getAttribute("data-mobile");
    var role = signIn(mobile, DEMO_PASSWORD);

    clearMessages();
    mobileInput.value = mobile;
    passwordInput.value = "";
    setMobileError(false);
    if (role) {
      finishSignIn(role);
    }
  }

  function handleToggle() {
    var show = passwordInput.type === "password";
    passwordInput.type = show ? "text" : "password";
    toggleButton.setAttribute("aria-pressed", String(show));
    toggleButton.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggleIcon.setAttribute("href", show ? "#i-eye-off" : "#i-eye");
  }

  function handleMobileInput() {
    var digits = mobileInput.value.replace(/\D/g, "");
    if (digits !== mobileInput.value) {
      mobileInput.value = digits;
    }
    messageBox.replaceChildren();
    if (!mobileError.hidden && MOBILE_PATTERN.test(digits)) {
      setMobileError(false);
    }
  }

  form.addEventListener("submit", handleSubmit);
  mobileInput.addEventListener("input", handleMobileInput);
  mobileInput.addEventListener("blur", function () {
    if (mobileInput.value !== "") {
      validateMobile();
    }
  });
  passwordInput.addEventListener("input", function () {
    messageBox.replaceChildren();
  });
  toggleButton.addEventListener("click", handleToggle);
  tiles.forEach(function (tile) {
    tile.addEventListener("click", handleTile);
  });
})();
