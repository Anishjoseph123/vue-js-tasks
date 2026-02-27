<template>
  <div>
    <v-card flat class="mx-auto mt-12">
      <v-data-table :headers="headers" :items="tabItems" :items-per-page="10">
        <template v-slot:[`item.actions`]="{ item }">
          <v-icon color="red" @click="delete_item(item)">mdi-delete</v-icon>
          <v-icon color="success" class="mr-n4" @click="openDialog = true"
            >mdi-eye</v-icon
          >
        </template>
      </v-data-table>
    </v-card>
    <div>
      <ViewDialog :openDialog="openDialog" @clicked="close_dialog" />
    </div>
  </div>
</template>

<script>
/* eslint-disable */
import ViewDialog from "./Dialogs/ViewDialog.vue";
export default {
  data: () => ({
    headers: [
      {
        text: "Name",
        value: "user_name",
        align: "start",
        sortable: false,
      },
      {
        text: "Actions",
        value: "actions",
        align: "start",
        sortable: false,
      },
    ],
    tabItems: [
      {
        user_name: "aj",
      },
    ],
    openDialog: false,
  }),
  components: {
    ViewDialog,
  },
  methods: {
    close_dialog() {
      this.openDialog = false;
    },
  },
};
</script>

<style></style>
