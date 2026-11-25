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
  { label: '全部', value: 'all' },
  { label: '应用', value: 'app' },
  { label: '组件', value: 'component' },
];
</script>

<template>
  <UForm label-position="inline">
    <UFormField label="关键词" html-for="inline-keyword">
      <UInput id="inline-keyword" v-model="keyword" placeholder="搜索应用" />
    </UFormField>
    <UFormField label="类型" html-for="inline-type">
      <USelect id="inline-type" v-model="type" :options="types" />
    </UFormField>
    <UButton type="submit" variant="primary">查询</UButton>
  </UForm>
</template>
