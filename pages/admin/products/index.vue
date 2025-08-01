<template>
    <div class="px-10">
        <Heading :title="'Products'" :subtitle="'Manage Products'">
            <template #action>
                <Sheet v-model:open="isOpen">
          <SheetTrigger as-child>
            <Button type="submit">
              <div class="flex items-center gpa-2">
                <Icon name="ic:baseline-plus" size="20" />
                <span>Add New</span>
              </div>
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add Size</SheetTitle>
              <SheetDescription>
                Make changes to your size here. Click save when you're done.
              </SheetDescription>
            </SheetHeader>
            <form @submit.prevent="SaveForm">
              <div class="grid gap-4 py-4">
                <div class="grid gap-4">
                  <Label for="name"> Name </Label>
                  <Input
                    id="name"
                    placeholder="Large"
                    v-model="form.name"
                    required
                  />
                </div>
                <div class="grid gap-4">
                  <Label for="size"> Size </Label>
                  <Input
                    id="size"
                    placeholder="lg"
                    v-model="form.size"
                    required
                  />
                </div>
              </div>
              <SheetFooter>
                <!-- Actual visible button (not wrapped in SheetClose) -->
                <Button type="submit">Save changes</Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
            </template>
        </Heading>
     <Input class="max-w-sm mt-5"
        placeholder="Filter records...">    
    </Input>
    <div class="border rounded-md mt-5">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead class="w-[300px]"> Invoice </TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead> Amount </TableHead>
            <TableHead class="text-right" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="invoice in invoices" :key="invoice.invoice">
            <TableCell class="font-medium">
              {{ invoice.invoice }}
            </TableCell>
            <TableCell>{{ invoice.paymentStatus }}</TableCell>
            <TableCell>{{ invoice.paymentMethod }}</TableCell>
            <TableCell>
              {{ invoice.totalAmount }}
            </TableCell>
            <TableCell class="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger as-child>
                  <Icon name="ix:line-dot" size="20" />
                </DropdownMenuTrigger>
                <DropdownMenuContent class="w-10">
                  <DropdownMenuRadioGroup>
                    <DropdownMenuRadioItem value="copyId">
                      Copy ID
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="edit">
                      Edit
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="delete">
                      Delete
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: ["admin"],
  layout: "admin-only",
});
const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: "$200.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00",
    paymentMethod: "Credit Card",
  },
];

const form = reactive({
  name: "",
  size: "",
});
const isOpen = ref(false);
const SaveForm = async () => {
  console.log("Save Form", form);

  isOpen.value = false;

  // Optional: reset form
  form.name = "";
  form.size = "";
};
</script>

<style></style>
