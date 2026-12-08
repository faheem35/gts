export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { steel: '#3d4143', ink: '#1f2224', spark: '#ED9248', sheet: '#f3f2ef' },
      fontFamily: { display: ['"Barlow Condensed"', 'sans-serif'], body: ['Barlow', 'sans-serif'] },
      keyframes: { marquee: { to: { transform: 'translateX(-50%)' } }, bob: { '50%': { transform: 'translateY(10px)' } },
        rise: { from: { opacity: 0, transform: 'translateY(28px)' }, to: { opacity: 1, transform: 'none' } },
        cut: { from: { clipPath: 'inset(0 100% 0 0)' }, to: { clipPath: 'inset(0 0 0 0)' } },
      },
      animation: { marquee: 'marquee 40s linear infinite', bob: 'bob 1.8s ease-in-out infinite', rise: 'rise .8s cubic-bezier(.2,.7,.2,1) both', cut: 'cut 1.1s cubic-bezier(.7,0,.2,1) both' },
    },
  },
  plugins: [],
}
