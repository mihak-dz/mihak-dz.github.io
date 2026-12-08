// Shared Tailwind (CDN) config: load AFTER the CDN script on every page.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: '#F6F4EE', 2: '#EFEBE1', 3: '#FBF9F5' },
        sand: { DEFAULT: '#E2DCCE', dark: '#CFC7B4' },
        sage: {
          50: '#F1F5EF',
          100: '#E2EBDE',
          200: '#C5D5BF',
          300: '#A3BA9B',
          400: '#86A07D',
          500: '#64805D',
          600: '#4E6949',
          700: '#3B5237',
          800: '#2D3F2B',
          900: '#1F2E22',
          950: '#162119',
        },
        slate: {
          deep: '#1D2932',
          ink: '#283640',
          soft: '#4D5E6B',
          mute: '#6E7E8A',
        },
        brass: { DEFAULT: '#9A6E2A', soft: '#F3E9D4' },
        danger: '#A84734',
      },
      fontFamily: {
        display: ['"Thmanyah Serif Display"', 'serif'],
        body: ['"Thmanyah Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(29,41,50,.05), 0 10px 28px -14px rgba(29,41,50,.16)',
        lift: '0 12px 30px -16px rgba(29,41,50,.22)',
      },
    },
  },
};
