(function () {
  "use strict";

  var NAV_BREAKPOINT = 1240;

  var body = document.body;
  var header = document.querySelector(".header");
  var topbar = document.querySelector(".topbar");
  var menuToggle = document.querySelector(".header__menu-toggle");
  var nav = document.querySelector(".header__nav");
  var overlay = document.querySelector(".header__overlay");
  var navLinks = document.querySelectorAll(".header__nav-link");
  var leadForm = document.querySelector(".lead-form");

  function setChromeHeight() {
    var topbarHeight = topbar ? topbar.offsetHeight : 0;
    var headerHeight = header ? header.offsetHeight : 0;
    document.documentElement.style.setProperty(
      "--site-chrome-height",
      topbarHeight + headerHeight + "px"
    );
  }

  function isMenuOpen() {
    return body.classList.contains("is-menu-open");
  }

  function syncNavAria() {
    var isMobileNav = window.innerWidth <= NAV_BREAKPOINT;
    if (!nav) return;

    if (!isMobileNav) {
      nav.removeAttribute("aria-hidden");
      if (overlay) overlay.setAttribute("aria-hidden", "true");
      return;
    }

    if (isMenuOpen()) {
      nav.setAttribute("aria-hidden", "false");
      if (overlay) overlay.setAttribute("aria-hidden", "false");
    } else {
      nav.setAttribute("aria-hidden", "true");
      if (overlay) overlay.setAttribute("aria-hidden", "true");
    }
  }

  function openMenu() {
    body.classList.add("is-menu-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close menu");
    }
    syncNavAria();
  }

  function closeMenu() {
    body.classList.remove("is-menu-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    }
    syncNavAria();
  }

  function toggleMenu() {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMenu);
  }

  if (overlay) {
    overlay.addEventListener("click", closeMenu);
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    setChromeHeight();
    if (window.innerWidth > NAV_BREAKPOINT && isMenuOpen()) {
      closeMenu();
    } else {
      syncNavAria();
    }
  });

  if (leadForm) {
    leadForm.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }

  setChromeHeight();
  syncNavAria();
  window.addEventListener("load", setChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(setChromeHeight);
  }

  if (typeof ResizeObserver !== "undefined") {
    var observer = new ResizeObserver(setChromeHeight);
    if (topbar) observer.observe(topbar);
    if (header) observer.observe(header);
  }
})();
