# prettier-plugin-taiga-mdast

Formats Markdown code fences using the Prettier overrides for each language.

Install after npm publication:

```bash
npm i -D prettier-plugin-taiga-mdast
```

```ts
// prettier.config.ts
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

The Taiga config is optional. Overrides match a virtual `snippet.<extension>` next to the Markdown file.
