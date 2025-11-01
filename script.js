const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");
const yearEl = document.getElementById("year");
const navLinks = document.querySelectorAll(".nav-list a");

if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
        const isOpen = navList.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
        const target = event.target;
        if (!target) {
            return;
        }

        if (!navList.contains(target) && !navToggle.contains(target)) {
            navList.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
        }
    });
}

if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}

if (navLinks.length) {
    const currentPath = window.location.pathname;
    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (!href || href.startsWith("#")) {
            return;
        }

        const resolvedPath = new URL(href, window.location.href).pathname;
        if (resolvedPath === currentPath) {
            link.classList.add("is-active");
        }
    });

    if (currentPath.includes("/articles/") && !currentPath.endsWith("/articles/index.html")) {
        const archiveLink = Array.from(navLinks).find((link) => link.getAttribute("href") === "index.html");
        if (archiveLink) {
            archiveLink.classList.add("is-active");
        }
    }
}
