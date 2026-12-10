/**
 * Moshiur Rahman — Personal Website
 * Progressive enhancements:
 * 1. Content-aware responsive navbar (Popover API + fallback)
 * 2. Accessible email copy utility
 * 3. Current copyright year synchronization
 */

(() => {
  "use strict";

  const initResponsiveNav = () => {
    const header = document.querySelector(".site-header");
    const inner = header?.querySelector(".header-inner");
    const menuButton = header?.querySelector(".menu-button");
    const menu = document.getElementById("site-menu");

    if (!header || !inner || !menuButton || !menu) {
      return;
    }

    const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    let lastWidth = header.getBoundingClientRect().width;

    const syncExpandedState = () => {
      const isOpen = supportsPopover
        ? menu.matches(":popover-open")
        : menu.classList.contains(":popover-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    };

    const setPolyfillPopoverOpen = (open) => {
      menu.classList.toggle(":popover-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
    };

    const updateNavLayout = () => {
      const wasOpen = supportsPopover
        ? menu.matches(":popover-open")
        : menu.classList.contains(":popover-open");

      header.classList.add("is-measuring", "is-wide");
      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;
      header.classList.toggle("is-wide", fitsInline);

      if (fitsInline) {
        menu.removeAttribute("popover");
        menu.classList.remove(":popover-open");
        menuButton.setAttribute("aria-expanded", "false");
      } else {
        menu.setAttribute("popover", "auto");
        if (wasOpen) {
          if (supportsPopover) {
            try {
              menu.showPopover();
            } catch {
              // Ignore if already open or detached
            }
          } else {
            setPolyfillPopoverOpen(true);
          }
        }
        syncExpandedState();
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    if (supportsPopover) {
      menu.addEventListener("toggle", syncExpandedState);
    } else {
      // Lightweight offline fallback for browsers without native Popover API
      menuButton.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = menu.classList.contains(":popover-open");
        setPolyfillPopoverOpen(!isOpen);
      });

      document.addEventListener("click", (event) => {
        if (
          menu.classList.contains(":popover-open") &&
          !menu.contains(event.target) &&
          !menuButton.contains(event.target)
        ) {
          setPolyfillPopoverOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.classList.contains(":popover-open")) {
          setPolyfillPopoverOpen(false);
          menuButton.focus();
        }
      });
    }

    updateNavLayout();

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(() => {
        const currentWidth = header.getBoundingClientRect().width;
        const isWide = header.classList.contains("is-wide");

        if (isWide || currentWidth > lastWidth) {
          updateNavLayout();
        }
        lastWidth = currentWidth;
      });

      observer.observe(header);
      observer.observe(menu);
    } else {
      window.addEventListener("resize", updateNavLayout, { passive: true });
    }
  };

  const initCopyEmail = () => {
    const copyButtons = document.querySelectorAll("[data-copy-email]");
    if (!copyButtons.length || !navigator.clipboard) {
      return;
    }

    copyButtons.forEach((button) => {
      button.hidden = false;

      button.addEventListener("click", async () => {
        const email = button.getAttribute("data-copy-email");
        const statusId = button.getAttribute("data-status-target");
        const statusEl = statusId ? document.getElementById(statusId) : null;

        if (!email) {
          return;
        }

        try {
          await navigator.clipboard.writeText(email);
          if (statusEl) {
            statusEl.textContent = "Email address copied to clipboard.";
          }
        } catch {
          if (statusEl) {
            statusEl.textContent = "Please use the email link directly: " + email;
          }
        }
      });
    });
  };

  const syncCopyrightYear = () => {
    const yearEl = document.getElementById("current-year");
    if (!yearEl) {
      return;
    }
    const year = new Date().getFullYear();
    if (year >= 2026) {
      yearEl.textContent = String(year);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    initResponsiveNav();
    initCopyEmail();
    syncCopyrightYear();
  });
})();
