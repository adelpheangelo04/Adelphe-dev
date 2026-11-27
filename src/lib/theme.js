export function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
}

export function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
        localStorage.setItem('theme', theme);
    } catch {
        /* storage unavailable */
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
}

export function toggleTheme() {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
}
