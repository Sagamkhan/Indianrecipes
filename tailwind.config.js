/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        zaayka: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316', // Vibrant Warm Orange
          600: '#EA580C', // Deep Warm Orange
          700: '#C2410C', // Burnt Orange Accent
          800: '#9A3412',
          900: '#7C2D12',
        },
        brand: {
          bg: '#FDF8F2',          // Page Background: Warm cream / soft off-white
          border: '#F3E5D8',      // Subtle card border
          surface: '#FFFFFF',     // Card Surface: Pure white
          peach: '#FCEEE3',       // Secondary Highlight Surface: Soft peach
          beige: '#FFF4EB',       // Secondary Highlight Surface: Soft beige
          charcoal: '#1F2937',    // Primary Text: Dark charcoal/brown
          warmGray: '#6B7280',    // Secondary Muted Text: Warm gray
          burntOrange: '#C2410C', // Accent Headings: Burnt orange
          darkBg: '#121212',      // Deep matte charcoal (#121212 / #161616)
          darkCard: '#1E1E1E',    // Elevated dark gray (#1E1E1E)
          darkBorder: '#2E2E2E',  // Subtle dark borders (#2E2E2E)
          darkMuted: '#A1A1AA',   // Soft cool gray (#A1A1AA)
          darkOrange: '#FB923C',  // Warm orange text & highlights (#FB923C)
        },
        status: {
          successBg: '#DCFCE7',
          successText: '#166534',
          warningBg: '#FEF3C7',
          warningText: '#92400E',
          dangerBg: '#FEE2E2',
          dangerText: '#991B1B',
          neutralBg: '#F3F4F6',
          neutralText: '#374151',
        }
      },
      fontFamily: {
        sans: ["'Poppins'", 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'warm': '0 4px 20px -2px rgba(234, 88, 12, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'warm-hover': '0 10px 25px -4px rgba(234, 88, 12, 0.15), 0 4px 10px -2px rgba(0, 0, 0, 0.04)',
        'warm-lg': '0 20px 30px -6px rgba(234, 88, 12, 0.18)',
      }
    },
  },
  plugins: [],
}
