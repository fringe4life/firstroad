const config = {
  plugins: {
    "@stylexswc/postcss-plugin": {
      include: ["src/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
      rsOptions: {
        aliases: {
          "@/*": ["./src/*"],
          "@astryxdesign/core": ["./node_modules/@astryxdesign/core"],
          "@astryxdesign/core/*": ["./node_modules/@astryxdesign/core/*"],
        },
        dev: process.env.NODE_ENV === "development",
        unstable_moduleResolution: { type: "commonJS" },
      },
    },
  },
};

export default config;
