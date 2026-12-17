<script setup lang="ts">
import { ref } from 'vue';

import { UForm, type FormExpose } from '@uilo/kit-form';

const form = ref<FormExpose | null>(null);
const inputValue = ref('');
const events = ref<string[]>([]);
const rootInfo = ref('');

const onSubmit = (): void => {
  events.value.push('submit');
};

const onReset = (): void => {
  events.value.push('reset');
};

const onInvalid = (): void => {
  events.value.push('invalid');
};

const callSubmit = (): void => {
  form.value?.submit();
};

const callReset = (): void => {
  form.value?.reset();
};

const readRoot = (): void => {
  rootInfo.value = form.value?.root?.tagName ?? 'none';
};
</script>

<template>
  <div id="form-coverage">
    <UForm ref="form" name="coverage-form" @submit="onSubmit" @reset="onReset" @invalid="onInvalid">
      <input id="form-coverage-input" v-model="inputValue" name="field" required minlength="3" />
      <button id="form-coverage-native-submit" type="submit">原生提交</button>
      <button id="form-coverage-native-reset" type="reset">原生重置</button>
    </UForm>
    <button id="form-coverage-submit" type="button" @click="callSubmit">调用提交</button>
    <button id="form-coverage-reset" type="button" @click="callReset">调用重置</button>
    <button id="form-coverage-root" type="button" @click="readRoot">读取根元素</button>
    <p id="form-coverage-events">{{ events.join(',') }}</p>
    <p id="form-coverage-root-info">{{ rootInfo }}</p>
  </div>
</template>
