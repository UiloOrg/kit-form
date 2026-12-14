import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UForm',
      slug: 'form',
      siteId: 'kit',
      sitePath: 'components/form',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.1',
      examplesOrder: ['AllFieldsDemo', 'LeftLayoutDemo', 'InlineLayoutDemo', 'ValidationDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
