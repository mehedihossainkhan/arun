/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class", content: ["./*.html"], theme: {
        screens: {
            xs: "375px",
            sm: "576px", // => @media (min-width: 576px) { ... }
            md: "768px", // => @media (min-width: 768px) { ... }
            lg: "992px", // => @media (min-width: 992px) { ... }
            xl: "1200px", // => @media (min-width: 1200px) { ... }
            xxl: "1440px", // => @media (min-width: 1400px) { ... }
            xxxl: "1600px", // => @media (min-width: 1600px) { ... }
        }, extend: {
            fontFamily: {
                playfair: ["Playfair Display", "serif"],
                geist: ["Geist"],
            },

            colors: {
                primary: '#E16D5E',
                body: "#333333",
                gray: "#F0F0F1",
                dark: "#171717",
            },
        },
    }, plugins: [],
};
