const themeStorageKey = "theme";

type Theme = "garden" | "forest";

function isDark() {
    return document.documentElement.dataset.theme === "forest";
}

function syncThemeControls() {
    document.querySelectorAll<HTMLElement>("[data-theme-toggle]").forEach((toggle) => {
        toggle.setAttribute("aria-pressed", String(isDark()));
    });
}

function applyTheme(theme: Theme, persist = false) {
    document.documentElement.dataset.theme = theme;
    if (persist) {
        try {
            window.localStorage.setItem(themeStorageKey, theme);
        } catch {}
    }
    syncThemeControls();
}

function preferredTheme(): Theme {
    try {
        const stored = window.localStorage.getItem(themeStorageKey);
        if (stored === "forest" || stored === "dark") return "forest";
        if (stored === "garden" || stored === "light") return "garden";
    } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "forest" : "garden";
}

function setupTheme() {
    syncThemeControls();

    document.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("[data-theme-toggle]")) {
            applyTheme(isDark() ? "garden" : "forest", true);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "t" || event.metaKey || event.ctrlKey || event.altKey) return;
        const target = event.target;
        if (
            target instanceof HTMLElement &&
            (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
        ) {
            return;
        }
        applyTheme(isDark() ? "garden" : "forest", true);
    });

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => applyTheme(preferredTheme()));

    window.addEventListener("storage", (event) => {
        if (event.key === themeStorageKey || event.key === null) applyTheme(preferredTheme());
    });
}

function setupCatStage() {
    const stage = document.querySelector<HTMLElement>("[data-cat-stage]");
    const button = stage?.querySelector<HTMLButtonElement>("[data-cat-pet]");
    const mood = stage?.querySelector<HTMLElement>("[data-cat-mood]");
    if (!stage || !button || !mood) return;

    const moods = [
        "percolating...",
        "synthesizing...",
        "crunching...",
        "brewing...",
        "pondering...",
        "compiling...",
        "refactoring...",
        "architecting...",
        "debugging...",
        "accomplishing...",
        "wrangling...",
        "shipping...",
        "tinkering...",
    ] as const;

    let current = Math.floor(Math.random() * moods.length);
    mood.textContent = moods[current];

    button.addEventListener("click", () => {
        let next = Math.floor(Math.random() * (moods.length - 1));
        if (next >= current) next += 1;
        current = next;
        mood.textContent = moods[current];
    });
}

function setupScrollIndicators() {
    const root = document.documentElement;
    const track = document.querySelector<HTMLElement>(".scroll-progress__track");
    const threshold = 4;
    const barWidth = 4;
    const gapWidth = 3;
    const step = barWidth + gapWidth;
    let scheduled = false;

    const update = () => {
        scheduled = false;
        const maxScroll = Math.max(root.scrollHeight - window.innerHeight, 0);
        const scrollable = maxScroll > threshold;
        root.dataset.scrollable = String(scrollable);
        if (!scrollable) return;

        const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
        const availableWidth = track?.clientWidth ?? 0;
        const segments = Math.max(Math.floor((availableWidth + gapWidth) / step), 1);
        const exactTrackWidth = segments * step - gapWidth;
        const filledSegments = Math.round(progress * segments);
        const exactFillWidth = filledSegments > 0 ? filledSegments * step - gapWidth : 0;

        root.style.setProperty("--scroll-track-width", `${exactTrackWidth}px`);
        root.style.setProperty("--scroll-fill-width", `${exactFillWidth}px`);
    };

    const schedule = () => {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("load", schedule);

    if ("ResizeObserver" in window) {
        new ResizeObserver(schedule).observe(document.body);
    }
}

setupTheme();
setupCatStage();
setupScrollIndicators();
