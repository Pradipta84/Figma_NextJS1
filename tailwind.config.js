const { fontFamily } = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
  	container: {
  		center: true,
  		padding: '1rem',
  		screens: {
  			'2xl': '1200px'
  		}
  	},
  	extend: {
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			'muted-foreground': 'hsl(var(--muted-foreground))',
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			brand: {
  				primary: '#155ada',
  				secondary: '#1959ac',
  				accent: '#7c3aed',
  				midnight: '#043898',
  				cornflower: '#4080d4'
  			},
  			neutral: {
  				'50': '#fbfbfb',
  				'100': '#f4f4f4',
  				'200': '#f1f1f1',
  				'300': '#e6e6e6',
  				'400': '#c3c3c3',
  				'500': '#9f9f9f',
  				'700': '#3b3b3b',
  				'900': '#0e0d0d'
  			},
  			success: {
  				DEFAULT: '#16a34a',
  				foreground: '#dcfce7'
  			},
  			danger: {
  				DEFAULT: '#da1e28'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		fontFamily: {
  			sans: [
  				'var(--font-inter)',
                    ...fontFamily.sans
                ],
  			heading: [
  				'var(--font-figtree)',
                    ...fontFamily.sans
                ],
  			display: [
  				'var(--font-roboto)',
                    ...fontFamily.sans
                ],
  			condensed: [
  				'var(--font-roboto-condensed)',
                    ...fontFamily.sans
                ]
  		},
  		borderRadius: {
  			sm: 'calc(var(--radius) - 4px)',
  			md: 'calc(var(--radius) - 2px)',
  			lg: 'var(--radius)',
  			xl: '12px',
  			full: '100px'
  		},
  		boxShadow: {
  			'card-md': '0px 4px 25px rgba(0, 0, 0, 0.15)',
  			'card-lg': '0px 20px 25px -5px rgba(0, 0, 0, 0.1), 0px 0px 10px rgba(0, 0, 0, 0.07)'
  		},
  		keyframes: {
  			'fade-in': {
  				'0%': {
  					opacity: 0,
  					transform: 'translateY(12px)'
  				},
  				'100%': {
  					opacity: 1,
  					transform: 'translateY(0)'
  				}
  			},
  			'scale-pop': {
  				'0%': {
  					opacity: 0,
  					transform: 'scale(0.95)'
  				},
  				'100%': {
  					opacity: 1,
  					transform: 'scale(1)'
  				}
  			},
  			shimmer: {
  				'0%': {
  					backgroundPosition: '0% 50%'
  				},
  				'100%': {
  					backgroundPosition: '100% 50%'
  				}
  			}
  		},
  		animation: {
  			'fade-in': 'fade-in 0.6s ease forwards',
  			'scale-pop': 'scale-pop 0.35s ease forwards',
  			shimmer: 'shimmer 3s linear infinite'
  		}
  	}
  },
  plugins: [require('tailwindcss-animate')],
}

