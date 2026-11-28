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
