<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { UForm, type FormExpose } from '@uilo/kit-form';

const form = ref<FormExpose | null>(null);
const name = ref('');
const status = ref('');
const invalidCount = ref(0);

const validate = (): void => {
  status.value = form.value?.validate() ? '原生校验通过' : '原生校验未通过';
};

const submit = (): void => {
  status.value = '已提交';
};

const reset = (): void => {
  status.value = '已重置';
};
</script>

<template>
  <UForm
    id="validation-form"
    ref="form"
    name="profile"
    autocomplete="off"
    aria-label="账号表单"
    @submit="submit"
    @reset="reset"
    @invalid="invalidCount += 1"
  >
    <UFormField label="账号名称" html-for="validation-name" required hint="至少 3 个字符">
      <UInput
        id="validation-name"
        v-model="name"
        name="name"
        required
        :minlength="3"
        placeholder="输入账号名称"
      />
    </UFormField>
    <div class="form-actions">
      <UButton type="submit" variant="primary">提交</UButton>
      <UButton type="reset">重置</UButton>
      <UButton type="button" @click="validate">校验</UButton>
      <span v-if="status" class="form-status">{{ status }}</span>
      <span v-if="invalidCount" class="form-status">invalid {{ invalidCount }}</span>
    </div>
  </UForm>
</template>

<style scoped>
.form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
}

.form-status {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
