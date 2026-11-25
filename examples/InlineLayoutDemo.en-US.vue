<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { USelect } from '@uilo/kit-select';
import { ref } from 'vue';

import { UForm } from '@uilo/kit-form';

const keyword = ref('');
const type = ref('all');
const types = [
  { label: 'All', value: 'all' },
  { label: 'Apps', value: 'app' },
  { label: 'Components', value: 'component' },
];
</script>

<template>
  <UForm label-position="inline">
    <UFormField label="Keyword" html-for="inline-keyword">
      <UInput id="inline-keyword" v-model="keyword" placeholder="Search apps" />
    </UFormField>
    <UFormField label="Type" html-for="inline-type">
      <USelect id="inline-type" v-model="type" :options="types" />
    </UFormField>
    <UButton type="submit" variant="primary">Search</UButton>
  </UForm>
</template>
