document.addEventListener("DOMContentLoaded", () => {
    // 1. Theme Toggle Logic
    const themeBtn = document.getElementById("theme-toggle");

    // Check local storage or system preference
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const savedTheme = localStorage.getItem("theme");

    let currentTheme = savedTheme || (prefersLight ? "light" : "dark");
    document.documentElement.setAttribute("data-theme", currentTheme);

    themeBtn.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", currentTheme);
        localStorage.setItem("theme", currentTheme);
    });

    // 2. Prompt Symbol replication (compatibility with common.js)
    // common.js sets innerHTML of #prompt based on OS synchronously.
    setTimeout(() => {
        const mainPrompt = document.getElementById("prompt");
        if (mainPrompt) {
            const symbol = mainPrompt.innerHTML;
            const promptSyms = document.querySelectorAll(".prompt-sym");
            promptSyms.forEach(el => {
                el.innerHTML = symbol;
            });
        }
    }, 50);

    // 3. Scroll Animation Logic (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const animElements = document.querySelectorAll('.scroll-anim');
    animElements.forEach(el => observer.observe(el));
});
