/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            fontFamily: {
                display: ['"Instrument Serif"', 'Georgia', 'serif'],
                sans: ['Geist', 'system-ui', 'sans-serif'],
                mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
            },
            colors: {
                ink: 'rgb(var(--ink) / <alpha-value>)',
                paper: 'rgb(var(--paper) / <alpha-value>)',
                card: 'rgb(var(--card) / <alpha-value>)',
                line: 'rgb(var(--line) / <alpha-value>)',
                muted: 'rgb(var(--muted) / <alpha-value>)',
                accent: 'rgb(var(--accent) / <alpha-value>)',
            },
        },
    },
    plugins: [],
};
