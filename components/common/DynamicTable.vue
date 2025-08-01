<template>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead v-for="header in headers" :key="header">
          {{ header.name }}
        </TableHead>
      </TableRow>
    </TableHeader>

    <TableBody>
      <template v-if="isTableLoading">
        <TableRow>
          <TableCell :colspan="4" class="text-center py-10">
            <TableLoader />
          </TableCell>
        </TableRow>
      </template>
      <template v-else>
        <TableRow v-for="(row, rowIndex) in rows" :key="rowIndex">
          <TableCell v-for="(header, colIndex) in headers" :key="colIndex">
            <slot :name="`cell-${header.key}`" :row="row">
              <!-- default fallback: show data from row[header] if exists -->
              {{ row[header.key] ?? "-" }}
            </slot>
          </TableCell>
        </TableRow>
      </template>
    </TableBody>
  </Table>
</template>

<script setup>
defineProps({
  headers: {
    type: Array,
    required: true,
  },
  rows: {
    type: Array,
    required: true,
  },
  isTableLoading: {
    type: Boolean,
    default: false,
  },
});
</script>
