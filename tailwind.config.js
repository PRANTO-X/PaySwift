/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                primary: '#00D2FF',
                secondary: '#3A86FF',
                'bg-dark': '#050505',
                'bg-card': 'rgba(255, 255, 255, 0.03)',
                muted: '#94A3B8',
            },
            fontFamily: {
                heading: ['Outfit', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-brand': 'linear-gradient(135deg, #00D2FF 0%, #3A86FF 100%)',
            },
        },
    },
    plugins: [],
}
