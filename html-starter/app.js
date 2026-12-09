/* Arabic RTL Starter — Nilowave
   Small, dependency-free behaviours: theme, mobile nav, form check, table filter + sort. */

(function () {
  "use strict";

  var root = document.documentElement;

  /* Theme -------------------------------------------------------------- */
  var toggle = document.getElementById("theme-toggle");
  var stored = null;
  try { stored = localStorage.getItem("rtl-starter-theme"); } catch (e) { stored = null; }

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    if (toggle) {
      var dark = theme === "dark";
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.querySelector(".theme-label").textContent = dark ? "نهاري" : "ليلي";
    }
  }

  if (stored) {
    applyTheme(stored);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("rtl-starter-theme", next); } catch (e) {}
    });
  }

  /* Mobile nav --------------------------------------------------------- */
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Form validation ---------------------------------------------------- */
  var form = document.getElementById("demo-form");
  var success = document.getElementById("form-success");

  function showError(name, message) {
    var field = form.querySelector('[data-error-for="' + name + '"]');
    var input = form.elements[name];
    if (field) {
      field.textContent = message;
      field.hidden = !message;
    }
    if (input) {
      if (message) { input.setAttribute("aria-invalid", "true"); } else { input.removeAttribute("aria-invalid"); }
    }
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var ok = true;
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();

      if (name.length < 2) { showError("name", "اكتب الاسم (حرفين على الأقل)."); ok = false; }
      else { showError("name", ""); }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError("email", "اكتب بريد إلكتروني صحيح."); ok = false; }
      else { showError("email", ""); }

      if (success) { success.hidden = !ok; }
      if (ok) { form.reset(); }
    });

    form.addEventListener("reset", function () {
      showError("name", "");
      showError("email", "");
      if (success) { success.hidden = true; }
    });
  }

  /* Table filter + sort ------------------------------------------------ */
  var body = document.getElementById("table-body");
  var filter = document.getElementById("filter");

  if (filter && body) {
    filter.addEventListener("input", function () {
      var q = filter.value.trim().toLowerCase();
      Array.prototype.forEach.call(body.rows, function (row) {
        var text = row.textContent.toLowerCase();
        row.hidden = q.length > 0 && text.indexOf(q) === -1;
      });
    });
  }

  var sortButtons = document.querySelectorAll(".th-sort");
  Array.prototype.forEach.call(sortButtons, function (button) {
    button.addEventListener("click", function () {
      if (!body) { return; }
      var key = button.getAttribute("data-sort");
      var index = Array.prototype.indexOf.call(button.closest("tr").children, button.parentNode);
      var rows = Array.prototype.slice.call(body.rows);
      var asc = button.getAttribute("aria-sort") !== "ascending";

      rows.sort(function (a, b) {
        var av = a.cells[index].textContent.trim();
        var bv = b.cells[index].textContent.trim();
        if (key === "amount") {
          av = Number(av.replace(/[^\d٠-٩]/g, "").replace(/[٠-٩]/g, function (d) {
            return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
          }));
          bv = Number(bv.replace(/[^\d٠-٩]/g, "").replace(/[٠-٩]/g, function (d) {
            return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
          }));
        }
        if (av < bv) { return asc ? -1 : 1; }
        if (av > bv) { return asc ? 1 : -1; }
        return 0;
      });

      Array.prototype.forEach.call(sortButtons, function (other) {
        other.removeAttribute("aria-sort");
      });
      button.setAttribute("aria-sort", asc ? "ascending" : "descending");
      rows.forEach(function (row) { body.appendChild(row); });
    });
  });

  /* Footer year -------------------------------------------------------- */
  var year = document.getElementById("year");
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
