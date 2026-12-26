export default {
  plugins: ["../../../index.mjs"],
  tabWidth: 2,
  overrides: [
    {
      files: "*.ts",
      options: { tabWidth: 6, printWidth: 42, semi: false },
    },
  ],
};
