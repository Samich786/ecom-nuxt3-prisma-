<!-- components/BaseSheet.vue -->
<template>
  <Sheet :open="open" @update:open="$emit('update:open', $event)">
    <SheetTrigger as-child>
      <slot name="trigger" />
    </SheetTrigger>

    <SheetContent>
      <SheetHeader>
        <SheetTitle>{{ title }}</SheetTitle>
        <SheetDescription>{{ description }}</SheetDescription>
      </SheetHeader>

      <form @submit.prevent="$emit('submit')">
        <div class="grid gap-4 py-4">
          <!-- Custom form inputs -->
          <slot name="form" />
        </div>
        <SheetFooter>
          <Button type="submit">{{ submitText }}</Button>
        </SheetFooter>
      </form>
    </SheetContent>
  </Sheet>
</template>

<script setup lang="ts">
defineProps({
  open: Boolean,
  title: String,
  description: String,
  submitText: {
    type: String,
    default: 'Save',
  },
})
defineEmits(['update:open', 'submit'])
</script>
