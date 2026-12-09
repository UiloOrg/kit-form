<script lang="ts">
import type { FormLabelAlign, FormLabelPosition } from '@uilo/kit-config';

/** 表单容器属性。 */
export interface Props {
  /**
   * 标签位置：上下、左右或行内。
   * @default 'top'
   * @en Label position: top, left or inline.
   */
  labelPosition?: FormLabelPosition;
  /** 左右布局时的标签宽度（数字按 px）。 */
  labelWidth?: string | number;
  /**
   * 标签对齐方式。
   * @default 'right'
   * @en Label alignment.
   */
  labelAlign?: FormLabelAlign;
  /**
   * 是否关闭浏览器原生校验。
   * @default false
   * @en Whether to disable native validation.
   */
  novalidate?: boolean;
  /** 原生 autocomplete。 */
  autocomplete?: string;
  /** 原生 name。 */
  name?: string;
}

/** 表单对外暴露的方法。 */
export interface Expose {
  /** 原生表单元素。 */
  readonly root: HTMLFormElement | null;
  /** 触发原生提交；会触发 `submit` 事件。 */
  submit(): void;
  /** 重置表单原生状态。 */
  reset(): void;
  /** 执行原生校验；返回是否通过。 */
  validate(): boolean;
  /** 执行原生校验并请求浏览器展示错误；返回是否通过。 */
  reportValidity(): boolean;
}

/** 表单事件。 */
export interface Emits {
  /** 表单提交（已阻止默认跳转）。 */
  submit: [event: Event];
  /** 表单重置。 */
  reset: [event: Event];
  /** 原生 invalid 事件，每次失败控件触发一次。 */
  invalid: [element: HTMLElement];
}

/** 表单插槽。 */
export interface Slots {
  /** 表单字段。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { FORM_CONTEXT_KEY, useComponentProps } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
import { computed, provide, ref } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  labelPosition: 'top',
  labelAlign: 'right',
  labelWidth: undefined,
  novalidate: false,
  autocomplete: '',
  name: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UForm', rawProps);
defineSlots<Slots>();
const formEl = ref<HTMLFormElement | null>(null);

provide(FORM_CONTEXT_KEY, {
  get labelPosition() {
    return props.labelPosition;
  },
  get labelWidth() {
    return props.labelWidth;
  },
  get labelAlign() {
    return props.labelAlign;
  },
});

const style = computed(() =>
  props.labelWidth === undefined
    ? undefined
    : {
        '--uilo-form-label-width':
          typeof props.labelWidth === 'number' ? px(props.labelWidth) : props.labelWidth,
      },
);

const onSubmit = (event: Event): void => {
  emit('submit', event);
};

const onReset = (event: Event): void => {
  emit('reset', event);
};

const onInvalid = (event: Event): void => {
  if (event.target instanceof HTMLElement) emit('invalid', event.target);
};

const submit = (): void => {
  formEl.value?.requestSubmit();
};

const reset = (): void => {
  formEl.value?.reset();
};

const validate = (): boolean => formEl.value?.checkValidity() ?? true;
const reportValidity = (): boolean => formEl.value?.reportValidity() ?? true;

defineExpose({
  get root(): HTMLFormElement | null {
    return formEl.value;
  },
  submit,
  reset,
  validate,
  reportValidity,
});
</script>

<template>
  <form
    ref="formEl"
    class="u-form"
    :class="`u-form--${labelPosition}`"
    :style="style"
    :name="name || undefined"
    :autocomplete="autocomplete || undefined"
    :novalidate="novalidate"
    @submit.prevent="onSubmit"
    @reset="onReset"
    @invalid.capture="onInvalid"
  >
    <slot />
  </form>
</template>

<style scoped>
.u-form {
  display: grid;
  gap: var(--uilo-space-4);
  font-family: var(--uilo-font-sans);
}

.u-form--inline {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-3) var(--uilo-space-4);
}
</style>
