(() => {
  "use strict";

  const root = document.documentElement;
  const config = window.CLARIVO_CONFIG || {};
  const themeButton = document.querySelector("[data-theme-button]");
  const menuButton = document.querySelector("[data-menu-button]");
  const navigation = document.querySelector("[data-navigation]");
  const header = document.querySelector("[data-header]");

  const storedTheme = localStorage.getItem("clarivo-theme");
  const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;

  function setTheme(theme) {
    root.dataset.theme = theme;
    themeButton?.setAttribute("aria-label", theme === "dark" ? "Use light theme" : "Use dark theme");
    themeButton?.setAttribute("aria-pressed", String(theme === "dark"));
  }

  setTheme(storedTheme || (systemDark ? "dark" : "light"));

  themeButton?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("clarivo-theme", nextTheme);
    setTheme(nextTheme);
  });

  function closeMenu() {
    menuButton?.setAttribute("aria-expanded", "false");
    navigation?.classList.remove("is-open");
  }

  menuButton?.addEventListener("click", () => {
    const opening = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(opening));
    navigation?.classList.toggle("is-open", opening);
  });

  navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => event.key === "Escape" && closeMenu());

  function updateHeader() {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll("[data-site-email]").forEach((node) => {
    if (!config.contactEmail) return;
    node.textContent = config.contactEmail;
    if (node instanceof HTMLAnchorElement) node.href = `mailto:${config.contactEmail}`;
  });

  document.querySelectorAll("[data-public-location]").forEach((node) => {
    if (config.publicLocation) node.textContent = config.publicLocation;
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const libraryGrid = document.querySelector("[data-library-grid]");
  const filterButtons = document.querySelectorAll("[data-library-filter]");
  const libraryStatus = document.querySelector("[data-library-status]");

  function appendText(parent, tag, text, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    parent.append(node);
    return node;
  }

  function createLibraryCard(item) {
    const article = document.createElement("article");
    article.className = "library-card";
    article.dataset.topic = item.topic;

    const meta = document.createElement("div");
    meta.className = "work-meta";
    appendText(meta, "span", item.type, "badge");
    const time = appendText(meta, "time", item.year);
    time.dateTime = item.date;
    article.append(meta);

    appendText(article, "h2", item.title);
    appendText(article, "p", item.summary);
    appendText(article, "p", `${item.author} · ${item.status}`, "byline");

    const actions = document.createElement("div");
    actions.className = "library-actions";
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = item.url;
    link.textContent = item.url.startsWith("http") ? "Open source record ↗" : "Read item →";
    if (item.url.startsWith("http")) link.rel = "external noopener";
    actions.append(link);

    if (item.citation) {
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "citation-button";
      copy.textContent = "Copy citation";
      copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(item.citation);
          copy.textContent = "Citation copied";
          setTimeout(() => { copy.textContent = "Copy citation"; }, 1800);
        } catch {
          copy.textContent = "Copy unavailable";
        }
      });
      actions.append(copy);
    }

    article.append(actions);
    return article;
  }

  function renderLibrary(filter = "All") {
    if (!libraryGrid || !Array.isArray(window.CLARIVO_LIBRARY)) return;
    const records = window.CLARIVO_LIBRARY.filter((item) => item.published && (filter === "All" || item.topic === filter));
    libraryGrid.replaceChildren(...records.map(createLibraryCard));
    if (libraryStatus) libraryStatus.textContent = `${records.length} public record${records.length === 1 ? "" : "s"} shown.`;
  }

  if (libraryGrid) {
    renderLibrary();
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((candidate) => candidate.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        renderLibrary(button.dataset.libraryFilter || "All");
      });
    });
  }

  document.querySelectorAll("[data-copy-citation]").forEach((button) => {
    button.addEventListener("click", async () => {
      const targetId = button.getAttribute("data-copy-citation");
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        button.textContent = "Citation copied";
        setTimeout(() => { button.textContent = "Copy citation"; }, 1800);
      } catch {
        button.textContent = "Copy unavailable";
      }
    });
  });

  const enquiryForm = document.querySelector("[data-enquiry-form]");
  const enquiryStatus = document.querySelector("[data-form-status]");

  enquiryForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      if (enquiryStatus) enquiryStatus.textContent = "Please complete the required fields.";
      return;
    }

    if (!config.contactEmail) {
      if (enquiryStatus) enquiryStatus.textContent = "The contact address is not configured. Please use the published contact route.";
      return;
    }

    const data = new FormData(enquiryForm);
    const body = [
      `Name: ${data.get("name")}`,
      `Organisation: ${data.get("organisation") || "Not stated"}`,
      `Country/time zone: ${data.get("location") || "Not stated"}`,
      `Service: ${data.get("service")}`,
      `Desired output: ${data.get("output") || "Not stated"}`,
      `Timing: ${data.get("timing") || "Not stated"}`,
      `Budget band: ${data.get("budget") || "Not stated"}`,
      `Data/ethics considerations: ${data.get("ethics") || "None stated"}`,
      "",
      "Decision or research problem:",
      String(data.get("problem") || ""),
      "",
      "No confidential, identifiable or restricted research data is attached to this initial enquiry."
    ].join("\n");

    const subject = encodeURIComponent(`Clarivo project enquiry — ${data.get("service")}`);
    if (enquiryStatus) enquiryStatus.textContent = "A prepared email will open. Review it before sending.";
    window.location.href = `mailto:${config.contactEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
  });
})();
