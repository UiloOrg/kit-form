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
  { label: '所有人', value: 'all' },
  { label: '仅登录用户', value: 'signed-in' },
];
</script>

<template>
  <UForm label-position="left" label-width="96px">
    <UFormField label="应用名称" html-for="left-name">
      <UInput id="left-name" v-model="name" />
    </UFormField>
    <UFormField label="可见范围" html-for="left-visibility">
      <USelect id="left-visibility" v-model="visibility" :options="scopes" />
    </UFormField>
    <UFormField label="发布通知">
      <USwitch v-model="notify" label="通知" />
    </UFormField>
  </UForm>
</template>
