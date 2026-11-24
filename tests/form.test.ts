import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h } from 'vue';

import { UForm } from '../src';
import { UFormField } from '@uilo/kit-form-field';

const Input = defineComponent({
  setup: () => () => h('input'),
});

describe('UForm', () => {
  it('默认上下布局，字段不继承左右布局类', () => {
    const wrapper = mount(UForm, {
      slots: { default: () => h(UFormField, { label: '名称' }, () => h(Input)) },
    });
    expect(wrapper.classes()).toContain('u-form--top');
    expect(wrapper.find('.u-form-field').classes()).toContain('u-form-field--top');
  });

  it('左右布局向字段提供标签宽度与位置', () => {
    const wrapper = mount(UForm, {
      props: { labelPosition: 'left', labelWidth: 120, labelAlign: 'right' },
      slots: { default: () => h(UFormField, { label: '名称' }, () => h(Input)) },
    });
    const field = wrapper.find('.u-form-field');
    expect(field.classes()).toContain('u-form-field--left');
    expect(field.classes()).toContain('u-form-field--label-right');
    expect(wrapper.attributes('style')).toContain('--uilo-form-label-width: 120px');
  });

  it('行内布局使用内联字段', () => {
    const wrapper = mount(UForm, {
      props: { labelPosition: 'inline' },
      slots: { default: () => h(UFormField, { label: '关键词' }, () => h(Input)) },
    });
    expect(wrapper.classes()).toContain('u-form--inline');
    expect(wrapper.find('.u-form-field').classes()).toContain('u-form-field--inline');
  });

  it('提交时阻止默认跳转并抛出事件', async () => {
    const wrapper = mount(UForm);
    await wrapper.find('form').trigger('submit');
    expect(wrapper.emitted('submit')).toHaveLength(1);
  });

  it('暴露 root/submit/reset 方法', async () => {
    const wrapper = mount(UForm);
    expect(wrapper.vm.root).toBe(wrapper.find('form').element);
    const form = wrapper.find('form').element as HTMLFormElement;
    const requestSubmit = vi.spyOn(form, 'requestSubmit').mockImplementation(() => undefined);
    wrapper.vm.submit();
    expect(requestSubmit).toHaveBeenCalled();
    const input = document.createElement('input');
    input.value = 'dirty';
    wrapper.vm.root?.appendChild(input);
    wrapper.vm.reset();
    expect(input.value).toBe('');
  });
});
