<template>
  <div class="px-10">
    <Heading title="Dashboard" subtitle="Overview of your store" />
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader>
            <CardDescription>
                <div class="flex items-center justify-between">
                    <span>Total Revenue</span>
                    <Icon name="bx:dollar" size="15" />
                </div>
            </CardDescription>
          <CardTitle>$850.00</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
            <CardDescription>
                <div class="flex items-center justify-between">
                    <span>Sales</span>
                    <Icon name="lsicon:sales-return-outline" size="15" />
                </div>
            </CardDescription>
          <CardTitle>+3</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
            <CardDescription>
                <div class="flex items-center justify-between">
                    <span>Products in Stock</span>
                    <Icon name="mdi:cube-outline" size="15" />
                </div>
            </CardDescription>
          <CardTitle>$850.00</CardTitle>
        </CardHeader>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: ["admin"],
  layout: "admin-only",
});
</script>

<style></style>
