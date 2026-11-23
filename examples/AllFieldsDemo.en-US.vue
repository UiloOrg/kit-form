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
  { label: 'Public', value: 'public' },
  { label: 'Internal', value: 'internal' },
];
const scopes = [
  { label: 'Everyone', value: 'all' },
  { label: 'Signed-in users', value: 'signed-in' },
];

const submit = (): void => {
  submitted.value = 'Submitted';
};
</script>

<template>
  <UForm label-position="top" @submit="submit">
    <UFormField
      label="App name"
      html-for="all-name"
      required
      hint="Lowercase letters, digits and dots"
    >
      <UInput id="all-name" v-model="name" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="App type">
      <URadioGroup v-model="type" :options="types" />
    </UFormField>
    <UFormField label="Visibility" html-for="all-visibility">
      <USelect id="all-visibility" v-model="visibility" :options="scopes" />
    </UFormField>
    <UFormField label="Release notes">
      <UTextarea v-model="description" :rows="3" placeholder="What changed" />
    </UFormField>
    <UFormField label="Version quota">
      <UInputNumber v-model="quota" :min="1" :max="100" />
    </UFormField>
    <UFormField label="Download limit">
      <USlider v-model="limit" />
    </UFormField>
    <UFormField label="Release notice">
      <USwitch v-model="notify" label="Notify" />
    </UFormField>
    <UFormField label="Resource bundle">
      <UUpload v-model:file-list="files" accept=".zip" :max-count="2" />
    </UFormField>
    <UFormField label="Agreement">
      <UCheckbox v-model="agreed" label="I have read and accept the developer agreement" />
    </UFormField>
    <div class="form-actions">
      <UButton type="submit" variant="primary">Submit</UButton>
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
