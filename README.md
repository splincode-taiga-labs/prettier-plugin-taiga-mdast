# prettier-plugin-taiga-mdast

Format fenced code in Markdown using the same Prettier configuration as standalone source files. Prettier normally
resolves overrides for the surrounding Markdown file, so a TypeScript code block inherits Markdown's indentation and
line width rather than the settings for `*.ts`.

The plugin reuses Prettier's built-in Markdown parser and printer, resolves the effective configuration for a virtual
file of the fenced language, and formats the code with Prettier. It does not duplicate language-specific format rules.

## Installation (after npm publication)

```bash
npm install --save-dev prettier prettier-plugin-taiga-mdast
```

The package is not yet published. It can be installed from a locally built tarball for testing with `npm pack`.

## Usage

Add the plugin to your existing Prettier configuration; keep your existing formatting commands. The examples below use a
TypeScript configuration (Node.js 22.6+; versions before 22.18 require the type-stripping flag). The compiled plugin
itself supports Node.js 20.19+.

```ts
// prettier.config.ts
export default {
  plugins: ['prettier-plugin-taiga-mdast'],
  tabWidth: 2,
  overrides: [
    {
      files: '*.ts',
      options: {tabWidth: 4, printWidth: 90},
    },
  ],
};
```

With a shared Taiga configuration:

```ts
import taiga from '@taiga-ui/prettier-config';

export default {
  ...taiga,
  overrides: [
    ...taiga.overrides,
    {
      files: '*.md',
      options: {plugins: [...taiga.plugins, 'prettier-plugin-taiga-mdast']},
    },
  ],
};
```

If your project already uses additional global Prettier plugins, include them in the Markdown override as well. Fenced
language aliases are resolved using Prettier's built-in language metadata; Angular-specific fences and Astro are also
recognized. The corresponding parser and plugins are taken from the consumer's config. The Taiga config is optional.

The synthetic filename is `snippet.<extension>` next to the Markdown file. File-type and directory overrides are
therefore respected; overrides for a specific filename, such as `package.json`, are not inferred from arbitrary fence
titles. Code without a recognized language, invalid snippets, indented code blocks, recursively embedded Markdown,
`prettier-ignore`, and `embeddedLanguageFormatting: 'off'` retain Prettier's normal behavior.

## Development

Use Node.js 24 or 26 for development (native TypeScript tests and configs). The npm package is compiled to JavaScript
with declaration files before packing.

```bash
npm ci
npm test
npm run format:check
npm run test:pack
```

The packed-consumer smoke test installs the actual tarball into an isolated fixture and verifies formatting with the
published package name. There is no publishing step in CI.
