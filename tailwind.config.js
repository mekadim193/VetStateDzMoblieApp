/** @type {import('tailwindcss').Config} */
module.exports = {
    // NOTE: Convert from web platform config
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0F8F6F',
                    50: '#E8F7F3',
                    100: '#D1EFE7',
                    200: '#A3DFCF',
                    300: '#75CFB7',
                    400: '#47BF9F',
                    500: '#0F8F6F',
                    600: '#0C7259',
                    700: '#095643',
                    800: '#06392D',
                    900: '#031D16',
                },
                accent: {
                    DEFAULT: '#1A2E4A',
                    50: '#EEF1F5',
                    100: '#DDE3EB',
                    200: '#BBC7D7',
                    300: '#99ABC3',
                    400: '#778FAF',
                    500: '#1A2E4A',
                    600: '#15253B',
                    700: '#101C2C',
                    800: '#0B131E',
                    900: '#05090F',
                },
                success: {
                    DEFAULT: '#2ECC71',
                    light: '#58D68D',
                    dark: '#27AE60',
                },
                warning: {
                    DEFAULT: '#FF9F43',
                    light: '#FFB366',
                    dark: '#F39C12',
                },
                error: {
                    DEFAULT: '#E74C3C',
                    light: '#EC7063',
                    dark: '#C0392B',
                },
                info: {
                    DEFAULT: '#3498DB',
                    light: '#5DADE2',
                    dark: '#2980B9',
                },
            },
            fontFamily: {
                // Platform's font families are specialized (BlinkMac, etc.), use simplified for now or custom later
                sans: ['System'],
            },
        },
    },
    plugins: [],
}
