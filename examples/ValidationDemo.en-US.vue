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
  status.value = form.value?.validate() ? 'Native validation passed' : 'Native validation failed';
};

const submit = (): void => {
  status.value = 'Submitted';
};

const reset = (): void => {
  status.value = 'Reset';
};
</script>

<template>
  <UForm
    id="validation-form"
    ref="form"
    name="profile"
    autocomplete="off"
    aria-label="Account form"
    @submit="submit"
    @reset="reset"
    @invalid="invalidCount += 1"
  >
    <UFormField
      label="Account name"
      html-for="validation-name"
      required
      hint="At least 3 characters"
    >
      <UInput
        id="validation-name"
        v-model="name"
        name="name"
        required
        :minlength="3"
        placeholder="Enter an account name"
      />
    </UFormField>
    <div class="form-actions">
      <UButton type="submit" variant="primary">Submit</UButton>
      <UButton type="reset">Reset</UButton>
      <UButton type="button" @click="validate">Validate</UButton>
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
