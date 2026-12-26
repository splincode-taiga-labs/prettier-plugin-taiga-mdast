import taiga from '@taiga-ui/prettier-config';

const plugins = [...taiga.plugins, 'prettier-plugin-astro'];

export default {
    ...taiga,
    plugins,
    overrides: [
        ...taiga.overrides,
        {
            files: '*.md',
            options: {plugins: [...plugins, '../../../dist/index.js']},
        },
        {
            files: '*.astro',
            options: {parser: 'astro'},
        },
    ],
};
