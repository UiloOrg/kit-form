<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { USelect } from '@uilo/kit-select';
import { USwitch } from '@uilo/kit-switch';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const name = ref('com.example.app');
const visibility = ref('all');
const notify = ref(true);
const scopes = [
  { label: 'Everyone', value: 'all' },
  { label: 'Signed-in users', value: 'signed-in' },
];
</script>

<template>
  <UForm label-position="left" label-width="96px">
    <UFormField label="App name" html-for="left-name">
      <UInput id="left-name" v-model="name" />
    </UFormField>
    <UFormField label="Visibility" html-for="left-visibility">
      <USelect id="left-visibility" v-model="visibility" :options="scopes" />
    </UFormField>
    <UFormField label="Release notice">
      <USwitch v-model="notify" label="Notify" />
    </UFormField>
  </UForm>
</template>
