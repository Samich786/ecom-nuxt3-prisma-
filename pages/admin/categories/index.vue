<template>
  <div class="px-10">
    <Heading :title="'Categories'" :subtitle="'Manage Categories'">
      <template #action>
        <DynamicSheet
          v-model:open="isOpen"
          title="Add Size"
          description="Make changes to your size here. Click save when you're done."
          submit-text="Save changes"
          @submit="saveForm"
        >
          <template #trigger>
            <Button type="button">
              <div class="flex items-center gap-2">
                <Icon name="ic:baseline-plus" size="20" />
                <span>Add New</span>
              </div>
            </Button>
          </template>

          <template #form>
            <div class="grid gap-4">
              <Label for="name">Name</Label>
              <Input
                id="name"
                v-model="form.name"
                placeholder="Large"
                required
              />
            </div>
          </template>
        </DynamicSheet>
      </template>
    </Heading>
    <Input
      class="max-w-sm mt-5"
      placeholder="Filter records..."
      v-model="search"
    />
    <div class="border rounded-md mt-5">
      <DynamicTable
        :headers="headers"
        :rows="categoryData"
        :isTableLoading="isTableLoading"
      >
        <template #cell-createdAt="{ row }">
          {{ formatDate(row.createdAt) }}
        </template>
        <template #cell-updatedAt="{ row }">
          {{ formatDate(row.updatedAt) }}
        </template>
        <template #cell-actions="{ row }">
          <!-- custom actions for this row -->
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <Icon name="ix:line-dot" size="20" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuRadioGroup>
                <DropdownMenuRadioItem value="copyId"
                  >Copy ID</DropdownMenuRadioItem
                >
                <DropdownMenuRadioItem value="edit" @click="editForm(row)"
                  >Edit</DropdownMenuRadioItem
                >
                <DropdownMenuRadioItem
                  value="delete"
                  @click="deleteCategory(row)"
                  >Delete</DropdownMenuRadioItem
                >
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </template>
      </DynamicTable>
    </div>
    
    <ConfirmationModal
      v-model:open="isConfirmOpen"
      :title="`Are you sure you want to delete ${selectedCategory?.name}?`"
      description="This action cannot be undone."
      confirm-text="Delete"
      cancel-text="Cancel"
      @confirm="deleteItem"
      @cancel="cancelDelete"
    >
    </ConfirmationModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: ["admin"],
  layout: "admin-only",
});
const { formatDate } = userStore();

const headers = [
  { name: "Name", key: "name" },
  { name: "CreatedAt", key: "createdAt" },
  { name: "UpdatedAt", key: "updatedAt" },
  { name: "Actions", key: "actions" },
];

type Category = {
  id: string;
  name: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

const search = ref("");
const debouncedSearch = useDebounce(search, 500); // wait 500ms
const page = ref(1);
const limit = 10;

// Fetch categories with reactive query
const {
  data: categories,
  pending,
  refresh,
  error,
} = await useFetch(
  () =>
    `/api/admin/categories?page=${page.value}&search=${debouncedSearch.value}&limit=${limit}`,
  { server: false }
);

const categoryData = computed(() => categories.value ?? []);
const isTableLoading = computed(() => pending.value);

if (error.value) {
  console.error("Error fetching categories:", error.value);
}

watch([debouncedSearch, page], () => {
  refresh();
});

function updateCategoryList() {
  refresh();
}

const form = reactive({
  name: "",
});
const isOpen = ref(false);
const isEdit = ref(false);
const selectedCategory = ref<Category | null>(null);
const saveForm = async () => {
  console.log("Save Form", form);
  if (isEdit.value) {
    const res = await $fetch(
      `/api/admin/categories/${selectedCategory.value?.id}`,
      {
        method: "PUT",
        body: form,
      }
    );
    isEdit.value = false;
  } else {
    const res = await $fetch("/api/admin/categories", {
      method: "POST",
      body: form,
    });
  }
  isOpen.value = false;
  updateCategoryList();
  // Optional: reset form
  form.name = "";
};

const editForm = async (row: Category) => {
  form.name = row.name;
  selectedCategory.value = row;
  isEdit.value = true;
  isOpen.value = true;
};
const isConfirmOpen = ref(false);
const cancelDelete = () => {
  isConfirmOpen.value = false;
};

const deleteItem = async () => {
  await $fetch(`/api/admin/categories/${selectedCategory.value?.id}`, {
    method: "DELETE",
  });
  isConfirmOpen.value = false;
  updateCategoryList();
};
const deleteCategory = async (row: Category) => {
  selectedCategory.value = row;
  isConfirmOpen.value = true;
};
</script>

<style></style>
