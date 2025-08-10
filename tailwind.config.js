module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        customColor: '#debe67',
        mainColor: '#202325',
        greyColor: '#9ca3af',
        customHoverColor: '#d2ae39',
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'),
  ],
};
