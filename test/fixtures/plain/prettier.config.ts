export default {
      plugins: ["../../../dist/index.js"],
      tabWidth: 2,
      overrides: [
            {
                  files: "*.ts",
                  options: {
                        tabWidth: 6,
                        printWidth: 42,
                        semi: false,
                  },
            },
      ],
}
