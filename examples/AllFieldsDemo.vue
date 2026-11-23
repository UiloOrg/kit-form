<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UCheckbox } from '@uilo/kit-checkbox';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { UInputNumber } from '@uilo/kit-input-number';
import { URadioGroup } from '@uilo/kit-radio-group';
import { USelect } from '@uilo/kit-select';
import { USlider } from '@uilo/kit-slider';
import { USwitch } from '@uilo/kit-switch';
import { UTextarea } from '@uilo/kit-textarea';
import { UUpload, type UploadFile } from '@uilo/kit-upload';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const name = ref('');
const description = ref('');
const type = ref('public');
const visibility = ref('all');
const quota = ref(10);
const limit = ref(40);
const notify = ref(true);
const agreed = ref(false);
const files = ref<UploadFile[]>([]);
const submitted = ref('');

const types = [
  { label: '公开', value: 'public' },
  { label: '企业内部', value: 'internal' },
];
const scopes = [
  { label: '所有人', value: 'all' },
  { label: '仅登录用户', value: 'signed-in' },
];

const submit = (): void => {
  submitted.value = '已提交';
};
</script>

<template>
  <UForm label-position="top" @submit="submit">
    <UFormField label="应用名称" html-for="all-name" required hint="小写字母、数字与点">
      <UInput id="all-name" v-model="name" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="应用类型">
      <URadioGroup v-model="type" :options="types" />
    </UFormField>
    <UFormField label="可见范围" html-for="all-visibility">
      <USelect id="all-visibility" v-model="visibility" :options="scopes" />
    </UFormField>
    <UFormField label="发布说明">
      <UTextarea v-model="description" :rows="3" placeholder="本次更新内容" />
    </UFormField>
    <UFormField label="版本配额">
      <UInputNumber v-model="quota" :min="1" :max="100" />
    </UFormField>
    <UFormField label="下载限速">
      <USlider v-model="limit" />
    </UFormField>
    <UFormField label="发布通知">
      <USwitch v-model="notify" label="通知" />
    </UFormField>
    <UFormField label="资源包">
      <UUpload v-model:file-list="files" accept=".zip" :max-count="2" />
    </UFormField>
    <UFormField label="协议">
      <UCheckbox v-model="agreed" label="我已阅读并同意开发者协议" />
    </UFormField>
    <div class="form-actions">
      <UButton type="submit" variant="primary">提交</UButton>
      <span v-if="submitted" class="form-status">{{ submitted }}</span>
    </div>
  </UForm>
</template>

<style scoped>
.form-actions {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.form-status {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
