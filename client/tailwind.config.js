/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                    950: '#172554',
                },
                gray: {
                    50: '#f9fafb',
                    100: '#f3f4f6',
                    200: '#e5e7eb',
                    300: '#d1d5db',
                    400: '#9ca3af',
                    500: '#6b7280',
                    600: '#4b5563',
                    700: '#374151',
                    800: '#1f2937',
                    900: '#111827',
                    950: '#030712',
                },
                surface: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                    400: '#94a3b8',
                    500: '#64748b',
                    600: '#475569',
                    700: '#334155',
                    800: '#1e293b',
                    900: '#0f172a',
                },
                neon: {
                    blue: '#38bdf8',
                    purple: '#a78bfa',
                    green: '#34d399',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                heading: ['Poppins', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 16px 45px rgba(15, 23, 42, 0.08)',
                'hover': '0 24px 70px rgba(15, 23, 42, 0.12)',
                'glow': '0 0 0 1px rgba(56, 189, 248, 0.12), 0 24px 80px rgba(56, 189, 248, 0.12)',
            },
            animation: {
                'fade-in': 'fadeIn 0.35s ease-in-out',
                'slide-up': 'slideUp 0.45s ease-out',
                'slide-in': 'slideIn 0.35s ease-out',
                'glow-pulse': 'glowPulse 3.5s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(16px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideIn: {
                    '0%': { opacity: '0', transform: 'translateX(-16px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                glowPulse: {
                    '0%, 100%': { boxShadow: '0 0 0 0 rgba(56, 189, 248, 0.18)' },
                    '50%': { boxShadow: '0 0 0 24px rgba(56, 189, 248, 0)' },
                },
            },
            borderRadius: {
                'sm': 'calc(0.5rem - 2px)',
                'md': 'calc(0.5rem - 1px)',
                'lg': '0.5rem',
                'xl': '0.75rem',
                '2xl': '1rem',
            },
        },
    },
    plugins: [],
}
