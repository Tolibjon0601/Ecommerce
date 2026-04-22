export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Manrope"', 'sans-serif'],
                display: ['"Space Grotesk"', 'sans-serif'],
            },
            boxShadow: {
                soft: '0 24px 80px rgba(15, 23, 42, 0.08)',
                card: '0 16px 48px rgba(15, 23, 42, 0.08)',
            },
            backgroundImage: {
                'warm-grid': 'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.12) 1px, transparent 0)',
            },
        },
    },
    plugins: [],
};
