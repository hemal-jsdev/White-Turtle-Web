/* Kosal ERP sign-in. Demo only: there is no back-end, so sign-in is simulated in the browser. */
(function () {
  var DEMO_PASSWORD = "kosal123";
  var SIGN_IN_DELAY_MS = 600;
  var WRONG_CREDENTIALS = "Wrong mobile number or password";
  var SVG_NS = "http://www.w3.org/2000/svg";

  var form = document.getElementById("sign-in-form");
  var mobile = document.getElementById("mobile");
  var password = document.getElementById("password");
  var toggle = document.getElementById("password-toggle");
  var submit = document.getElementById("submit");
  var alertBox = document.getElementById("form-alert");
  var status = document.getElementById("status");
  var mobileError = document.getElementById("mobile-error");
  var passwordError = document.getElementById("password-error");
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));

  var accounts = tiles.map(function (tile) {
    return { mobile: tile.dataset.mobile, role: tile.dataset.role, name: tile.dataset.name };
  });

  var busy = false;

  function findAccount(number, pass) {
    if (pass !== DEMO_PASSWORD) {
      return null;
    }
    return accounts.find(function (account) {
      return account.mobile === number;
    }) || null;
  }

  function setBusy(isBusy) {
    busy = isBusy;
    submit.disabled = isBusy;
    submit.textContent = isBusy ? "Signing in\u2026" : "Sign in";
    tiles.forEach(function (tile) {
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
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    ["M12 3 2 20h20z", "M12 10v4M12 17.5v.01"].forEach(function (d) {
      var path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  function showBanner() {
    var banner = document.createElement("div");
    banner.className = "alert";
    banner.appendChild(warningIcon());
    var text = document.createElement("span");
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
    window.setTimeout(function () {
      var account = findAccount(number, pass);
      setBusy(false);
      if (account) {
        status.textContent = "Signed in as " + account.role;
        return;
      }
      onFailure();
    }, SIGN_IN_DELAY_MS);
  }

  mobile.addEventListener("input", function () {
    var digits = mobile.value.replace(/\D/g, "").slice(0, 10);
    if (digits !== mobile.value) {
      mobile.value = digits;
    }
    clearFeedback();
    if (digits.length === 10) {
      clearFieldError(mobile, mobileError);
    }
  });

  mobile.addEventListener("blur", validateMobile);

  password.addEventListener("input", function () {
    clearFeedback();
    clearFieldError(password, passwordError);
  });

  toggle.addEventListener("click", function () {
    var show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(show));
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggle.querySelector(".field__toggle-show").hidden = show;
    toggle.querySelector(".field__toggle-hide").hidden = !show;
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (busy) {
      return;
    }
    var mobileOk = validateMobile();
    var passwordOk = validatePassword();
    if (!mobileOk) {
      mobile.focus();
      return;
    }
    if (!passwordOk) {
      password.focus();
      return;
    }
    signIn(mobile.value, password.value, function () {
      showBanner();
      password.value = "";
      password.focus();
    });
  });

  tiles.forEach(function (tile) {
    tile.addEventListener("click", function () {
      if (busy) {
        return;
      }
      clearFieldError(mobile, mobileError);
      clearFieldError(password, passwordError);
      signIn(tile.dataset.mobile, DEMO_PASSWORD, showBanner);
    });
  });
})();
