<template>
  <div>
    <div
      class="flex items-center justify-between px-5 py-3 bg-white border border-b text-black"
    >
      <div class="flex items-center space-x-2">
        <Icon name="streamline-ultimate:products-gifts" size="30"></Icon>
        <h1 class="text-lg font-semibold">My E-commerce</h1>
      </div>
      <div class="flex items-center space-x-2">
        <Select v-model="selected">
          <SelectTrigger>
            <!-- @vue-ignore -->
            <SelectValue placeholder="selected" />
          </SelectTrigger>
          <SelectContent class="w-48">
            <SelectGroup>
              <SelectItem value="/admin">Admin</SelectItem>
              <SelectItem value="/admin/analytics">Analytics</SelectItem>
              <SelectItem value="/admin/sizes">Sizes</SelectItem>
              <SelectItem value="/admin/categories">Categories</SelectItem>
              <SelectItem value="/admin/colors">Colors</SelectItem>
              <SelectItem value="/admin/products">Products</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Icon name="iconoir:profile-circle" size="40"></Icon>
        <Icon name="el:shopping-cart-sign" size="40" Color="#0aa64e"></Icon>
      </div>
    </div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const selected = ref(route.path) // set default value to current path

watch(selected, (newValue:any) => {
  if (newValue && newValue !== route.path) {
    navigateTo(newValue)
  }
})
</script>
