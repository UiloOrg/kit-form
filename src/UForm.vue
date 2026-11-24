<script setup lang="ts">
import { FORM_CONTEXT_KEY } from '@uilo/kit-config';
import { computed, provide, ref } from 'vue';

import type { Emits, Props, Slots } from './form.types';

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
