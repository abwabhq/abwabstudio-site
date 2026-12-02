/* AlSaahib website: the light/dark button. The only script on the site.
   It stores one value on this device, localStorage "theme" = "light" or "dark", and sends nothing anywhere.
   A tiny script in each page's <head> applies the saved value before the page is drawn, so there is no flash.
   Without JavaScript the button stays hidden and the site follows the device setting. */
(function () {
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var colors = { light: "#efe8da", dark: "#191716" };
  var metas = Array.prototype.slice.call(document.querySelectorAll('meta[name="theme-color"]'));
  var original = metas.map(function (m) { return m.getAttribute("content"); });

  function deviceTheme() { return media && media.matches ? "dark" : "light"; }
  function chosenTheme() {
    var t = root.getAttribute("data-theme");
    return t === "light" || t === "dark" ? t : null;
  }
  function currentTheme() { return chosenTheme() || deviceTheme(); }

  function save(value) {
    try {
      if (value) { localStorage.setItem("theme", value); } else { localStorage.removeItem("theme"); }
    } catch (e) { /* storage blocked: the choice lasts for this page only */ }
  }

  function updateMetas() {
    var chosen = chosenTheme();
    metas.forEach(function (m, i) {
      m.setAttribute("content", chosen ? colors[chosen] : original[i]);
    });
  }

  function updateButtons() {
    var dark = currentTheme() === "dark";
    document.querySelectorAll(".theme-toggle").forEach(function (b) {
      b.setAttribute("aria-label", dark ? b.getAttribute("data-label-light") : b.getAttribute("data-label-dark"));
      b.setAttribute("title", b.getAttribute("aria-label"));
      b.hidden = false;
    });
  }

  function toggle() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    if (next === deviceTheme()) {
      // Back to what the device shows: forget the choice, so the site follows the device again.
      root.removeAttribute("data-theme");
      save(null);
    } else {
      root.setAttribute("data-theme", next);
      save(next);
    }
    updateMetas();
    updateButtons();
  }

  document.querySelectorAll(".theme-toggle").forEach(function (b) { b.addEventListener("click", toggle); });
  if (media) {
    var onChange = function () { updateButtons(); };
    if (media.addEventListener) { media.addEventListener("change", onChange); } else if (media.addListener) { media.addListener(onChange); }
  }
  updateMetas();
  updateButtons();
})();
