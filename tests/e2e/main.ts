import { createApp, h } from 'vue';

import AllFieldsDemo from '../../examples/AllFieldsDemo.vue';
import InlineLayoutDemo from '../../examples/InlineLayoutDemo.vue';
import LeftLayoutDemo from '../../examples/LeftLayoutDemo.vue';
import ValidationDemo from '../../examples/ValidationDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp({
  render: () =>
    h('div', { class: 'form-e2e' }, [
      h('section', { 'data-demo': 'all' }, [h(AllFieldsDemo)]),
      h('section', { 'data-demo': 'left' }, [h(LeftLayoutDemo)]),
      h('section', { 'data-demo': 'inline' }, [h(InlineLayoutDemo)]),
      h('section', { 'data-demo': 'validation' }, [h(ValidationDemo)]),
    ]),
}).mount('#app');

if (new URLSearchParams(window.location.search).get('demo') === 'coverage') {
  const coverage = document.createElement('div');
  coverage.id = 'coverage';
  document.body.appendChild(coverage);
  createApp({
    render: () => h('section', { 'data-demo': 'coverage' }, [h(CoverageDemo)]),
  }).mount(coverage);
}
