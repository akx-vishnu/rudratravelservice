/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            colors: {
                ink: '#10233f',      // headings, dark sections
                body: '#45566f',     // running text
                paper: '#f3f5f8',    // page background
                line: '#d8dee8',
                plate: '#ffc400',    // Indian commercial number plate yellow
                go: '#12733f',       // WhatsApp / confirmation
            },
            fontFamily: {
                sans: ['Barlow', 'system-ui', 'sans-serif'],
                display: ['"Barlow Condensed"', 'Barlow', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
