// Dhax Kurt Catacutan portfolio. Plain JS, no build step.

(function () {
  // Header: solid background once the page is scrolled.
  var header = document.getElementById("site-header");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu.
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  // Fade sections in as they scroll into view.
  var reveals = document.querySelectorAll(".reveal");
  reveals.forEach(function (el) {
    var delay = el.getAttribute("data-delay");
    if (delay) el.style.animationDelay = delay + "ms";
  });
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in-view");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in-view"); });
  }

  // Small toast message, bottom right.
  var toast = document.getElementById("toast");
  var toastTimer;
  var ICONS = {
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>'
  };
  function showToast(type, text) {
    clearTimeout(toastTimer);
    toast.className = "toast " + type;
    toast.innerHTML = ICONS[type];
    var span = document.createElement("span");
    span.textContent = text;
    toast.appendChild(span);
    toast.hidden = false;
    toastTimer = setTimeout(function () { toast.hidden = true; }, 4000);
  }

  // Contact form: opens the visitor's email app with the message filled in.
  var form = document.getElementById("contact-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    if (!name || !email || !message) {
      showToast("error", "Please fill in all fields");
      return;
    }
    var subject = encodeURIComponent("New inquiry from " + name);
    var body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
    window.location.href = "mailto:kurtemail02@gmail.com?subject=" + subject + "&body=" + body;
    showToast("success", "Opening your email client…");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
