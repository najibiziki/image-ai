// tailwind.config.cjs (or .js if you're using ESM)
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // this is the important part!
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
