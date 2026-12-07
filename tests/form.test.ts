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
    expect(wrapper.attributes('style')).toContain(
      '--uilo-form-label-width: calc(120 * var(--uilo-unit))',
    );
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

describe('UForm validation and reactivity', () => {
  it('上下/左右布局上下文随属性更新', async () => {
    const wrapper = mount(UForm, {
      props: { labelPosition: 'top' },
      slots: { default: () => h(UFormField, { label: '名称' }, () => h(Input)) },
    });
    expect(wrapper.find('.u-form-field').classes()).toContain('u-form-field--top');
    await wrapper.setProps({ labelPosition: 'left', labelWidth: 88 });
    expect(wrapper.find('.u-form-field').classes()).toContain('u-form-field--left');
    expect(wrapper.attributes('style')).toContain(
      '--uilo-form-label-width: calc(88 * var(--uilo-unit))',
    );
  });

  it('validate 返回原生校验结果', () => {
    const wrapper = mount(UForm, {
      slots: { default: () => h('input', { required: true }) },
    });
    const vm = wrapper.vm as unknown as { validate: () => boolean };
    expect(vm.validate()).toBe(false);
    (wrapper.find('input').element as HTMLInputElement).value = 'ok';
    expect(vm.validate()).toBe(true);
  });

  it('reportValidity 触发 invalid 事件', () => {
    const wrapper = mount(UForm, {
      slots: { default: () => h('input', { required: true }) },
    });
    const vm = wrapper.vm as unknown as { reportValidity: () => boolean };
    expect(vm.reportValidity()).toBe(false);
    expect(wrapper.emitted('invalid')).toHaveLength(1);
    expect(wrapper.emitted('invalid')?.[0]?.[0]).toBe(wrapper.find('input').element);
  });

  it('重置触发 reset 事件', () => {
    const wrapper = mount(UForm);
    wrapper.vm.reset();
    expect(wrapper.emitted('reset')).toHaveLength(1);
  });

  it('透传原生 name、autocomplete 与 novalidate', () => {
    const wrapper = mount(UForm, {
      props: { name: 'settings', autocomplete: 'off', novalidate: true },
    });
    const form = wrapper.find('form');
    expect(form.attributes('name')).toBe('settings');
    expect(form.attributes('autocomplete')).toBe('off');
    expect(form.attributes('novalidate')).toBeDefined();
  });
});
