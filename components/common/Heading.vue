<template>
  <div class="flex items-center justify-between py-5 bg-white border-b">
    <div>
      <h1 class="text-xl font-bold">{{ title }}</h1>
      <p class="text-sm text-gray-500">{{ subtitle }}</p>
    </div>
    <slot name="action" />
  </div>
</template>

<script setup lang="ts">
// @ts-ignore
defineProps<{
  title: string;
  subtitle?: string;
}>();
</script>
