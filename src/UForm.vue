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
}

/** 表单对外暴露的方法。 */
export interface Expose {
  /** 原生表单元素。 */
  readonly root: HTMLFormElement | null;
  /** 触发原生提交；会触发 `submit` 事件。 */
  submit(): void;
  /** 重置表单原生状态。 */
  reset(): void;
}

/** 表单事件。 */
export interface Emits {
  /** 表单提交（已阻止默认跳转）。 */
  submit: [event: Event];
}

/** 表单插槽。 */
export interface Slots {
  /** 表单字段。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { FORM_CONTEXT_KEY } from '@uilo/kit-config';
import { computed, provide, ref } from 'vue';

const props = withDefaults(defineProps<Props>(), {
  labelPosition: 'top',
  labelAlign: 'right',
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();
const formEl = ref<HTMLFormElement | null>(null);

provide(FORM_CONTEXT_KEY, {
  labelPosition: props.labelPosition,
  labelWidth: props.labelWidth,
  labelAlign: props.labelAlign,
});

const style = computed(() =>
  props.labelWidth === undefined
    ? undefined
    : {
        '--uilo-form-label-width':
          typeof props.labelWidth === 'number' ? `${props.labelWidth}px` : props.labelWidth,
      },
);

const onSubmit = (event: Event): void => {
  emit('submit', event);
};

const submit = (): void => {
  formEl.value?.requestSubmit();
};

const reset = (): void => {
  formEl.value?.reset();
};

defineExpose({
  get root(): HTMLFormElement | null {
    return formEl.value;
  },
  submit,
  reset,
});
</script>

<template>
  <form
    ref="formEl"
    class="u-form"
    :class="`u-form--${labelPosition}`"
    :style="style"
    @submit.prevent="onSubmit"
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
