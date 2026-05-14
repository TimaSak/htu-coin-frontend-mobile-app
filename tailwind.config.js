/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}"
    ],
    theme: {
        extend: {
            colors: {
                htu: {
                    red: '#E31B23',
                    dark: '#1F2937',
                }
            }
        },
    },
    plugins: [],
}