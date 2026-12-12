(function () {
  var CONTACT_EMAIL = "hello@whiteturtle.example";
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var form = document.getElementById("contact-form");
  var thanks = document.getElementById("contact-thanks");
  var thanksMessage = document.getElementById("contact-thanks-message");
  var fallback = document.getElementById("contact-fallback");
  if (!form || !thanks || !thanksMessage || !fallback) {
    return;
  }

  var fields = [
    {
      input: form.elements.name,
      error: document.getElementById("name-error"),
      check: function (value) {
        return value ? "" : "Enter your name";
      }
    },
    {
      input: form.elements.email,
      error: document.getElementById("email-error"),
      check: function (value) {
        if (!value) {
          return "Enter your email address";
        }
        return EMAIL_PATTERN.test(value) ? "" : "Enter an email address like name@example.com";
      }
    },
    {
      input: form.elements.message,
      error: document.getElementById("message-error"),
      check: function (value) {
        return value ? "" : "Write a message";
      }
    }
  ];

  fallback.href = "mailto:" + CONTACT_EMAIL;
  fallback.textContent = CONTACT_EMAIL;

  function validateField(field) {
    var message = field.check(field.input.value.trim());
    field.error.textContent = message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
    return !message;
  }

  function buildMailtoUrl(name, email, message) {
    var subject = "Message from " + name;
    var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    return "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  fields.forEach(function (field) {
    field.input.addEventListener("blur", function () {
      validateField(field);
    });
    field.input.addEventListener("input", function () {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var firstInvalid = null;
    fields.forEach(function (field) {
      if (!validateField(field) && !firstInvalid) {
        firstInvalid = field.input;
      }
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();

    window.location.href = buildMailtoUrl(name, email, message);

    thanksMessage.textContent = "Thank you, " + name +
      ". Your email app should open with your message ready to send.";
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });
})();
