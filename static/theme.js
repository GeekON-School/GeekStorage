(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
        document.documentElement.dataset.bsTheme = preference.matches ? "dark" : "light";
    };
    apply();
    preference.addEventListener("change", apply);
})();
