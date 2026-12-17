// Copy-to-clipboard for the install commands. The page works without this script.
document.querySelectorAll("[data-copy]").forEach(function (button) {
  button.addEventListener("click", function () {
    var source = document.getElementById(button.getAttribute("data-copy"));
    var status = document.getElementById(button.getAttribute("aria-describedby"));
    if (!source || !navigator.clipboard) return;
    navigator.clipboard.writeText(source.innerText.trim()).then(function () {
      var label = button.textContent;
      button.textContent = "Copied";
      if (status) status.textContent = "Install commands copied to the clipboard.";
      setTimeout(function () { button.textContent = label; }, 1800);
    });
  });
});

// Contact form: send through Web3Forms as JSON and show the result inline.
// Without JavaScript the form posts to the same service directly.
(function () {
  var form = document.getElementById("contact-form");
  if (!form || !window.fetch) return;
  var status = document.getElementById("form-status");
  var button = form.querySelector('button[type="submit"]');
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.elements.botcheck.checked) return;
    var data = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name && !el.disabled && el.name !== "redirect" && el.name !== "botcheck") data[el.name] = el.value;
    });
    button.disabled = true;
    status.className = "form-status";
    status.textContent = "Sending…";
    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
      .then(function (res) {
        if (res.ok && String(res.body.success) === "true") {
          form.reset();
          status.textContent = "Thanks, your message is on its way. We'll reply by email.";
        } else { throw new Error(res.body.message || "failed"); }
      })
      .catch(function () {
        status.className = "form-status error";
        status.textContent = "Sorry, the message could not be sent. Please try again in a moment.";
      })
      .then(function () { button.disabled = false; });
  });
})();

// Plan buttons: preselect the contact form's topic. Without JavaScript they just jump to the form.
// "Tell me when …" topics are a one-time notice list (Security WL-6), and "Remove me from a list" is handled
// the same way: only email and topic are needed, so name and company are hidden and disabled (not sent) and
// the message is optional. Name is required in JS for every other topic; the HTML leaves it optional (S-2).
(function () {
  var select = document.querySelector('#contact-form select[name="topic"]');
  if (!select) return;
  var message = document.querySelector('#contact-form textarea[name="message"]');
  var optional = document.querySelector("#contact-form .msg-optional");
  var who = document.querySelectorAll("#contact-form .who");
  function sync() {
    var signup = /^(Tell me when |Remove me from a list$)/.test(select.value);
    message.required = !signup;
    optional.hidden = !signup;
    Array.prototype.forEach.call(who, function (label) {
      label.hidden = signup;
      var input = label.querySelector("input");
      input.disabled = signup;
      if (input.name === "name") input.required = !signup;
    });
  }
  sync();
  select.addEventListener("change", sync);
  document.querySelectorAll("a[data-topic]").forEach(function (link) {
    link.addEventListener("click", function () {
      select.value = link.getAttribute("data-topic");
      sync();
    });
  });
})();
