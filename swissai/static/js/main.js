/* SPDX-License-Identifier: Apache-2.0
 * Progressive enhancement only. All content and navigation remain readable
 * without JavaScript. No external JavaScript dependencies. */
(function () {
  "use strict";

  function initNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const navigation = document.getElementById("site-navigation");
    if (!toggle || !navigation) return;
    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      navigation.removeAttribute("data-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      if (open) {
        navigation.removeAttribute("data-open");
      } else {
        navigation.setAttribute("data-open", "");
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;
      close();
      toggle.focus();
    });
    document.addEventListener("click", (event) => {
      if (!navigation.hasAttribute("data-open") || navigation.contains(event.target) || toggle.contains(event.target)) return;
      close();
    });
    const wide = window.matchMedia("(min-width: 961px)");
    if (typeof wide.addEventListener === "function") {
      wide.addEventListener("change", close);
    }
  }

  function initDirectoryFilter(inputId, itemSelector, emptySelector, groupSelector) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const items = Array.from(document.querySelectorAll(itemSelector));
    const empty = document.querySelector(emptySelector);
    const reset = input.parentElement.querySelector(".search-reset");
    const status = document.getElementById(input.getAttribute("aria-controls"));
    const filter = () => {
      const query = input.value.trim().toLocaleLowerCase();
      let visible = 0;
      items.forEach((item) => {
        const match = !query || item.textContent.toLocaleLowerCase().includes(query);
        item.hidden = !match;
        if (match) visible += 1;
      });
      document.querySelectorAll(groupSelector).forEach((group) => {
        group.hidden = !Array.from(group.querySelectorAll(itemSelector)).some((item) => !item.hidden);
      });
      if (empty) empty.hidden = visible !== 0;
      if (reset) reset.hidden = !input.value;
      if (status) status.textContent = input.value ? `${visible} ${visible === 1 ? "result" : "results"} for “${input.value}”` : "";
    };
    input.addEventListener("input", filter);
    if (reset) {
      reset.addEventListener("click", () => {
        input.value = "";
        filter();
        input.focus();
      });
    }
  }

  initNavigation();
  initDirectoryFilter("member-filter", ".member-record", ".member-empty", ".directory-group");
  initDirectoryFilter("publication-filter", ".publication-record", ".publication-empty", ".publication-list");
})();
