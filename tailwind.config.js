/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        darkBase: "#24242a",
        panel: "#2d2e35",
        primaryGreen: "#88be32",
        secondaryGreen: "#5f8b2f",
        mutedDark: "#494a4f",
        mutedLight: "#696a6f"
      },
      boxShadow: {
        glow: "0 0 30px rgba(136,190,50,0.22)",
        redglow: "0 0 35px rgba(95,139,47,0.24)",
        panel: "0 24px 50px rgba(0,0,0,0.45)"
      },
      animation: {
        floaty: "floaty 7s ease-in-out infinite",
        pulseSoft: "pulseSoft 2.6s ease-in-out infinite",
        scan: "scan 9s linear infinite",
        drift: "drift 12s linear infinite"
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseSoft: {
          "0%,100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.02)" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(700%)" }
        },
        drift: {
          "0%": { transform: "translateX(-5%)" },
          "100%": { transform: "translateX(105%)" }
        }
      }
    }
  },
  plugins: []
};
