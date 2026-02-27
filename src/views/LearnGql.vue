<template>
  <div
    style="display: flex; align-items: center; justify-content: space-between"
  >
    <v-card
      outlined
      rounded="lg"
      elevation="2"
      height="auto"
      width="auto"
      class="mx-auto mt-12"
    >
      <v-card-title>{{ currentUser.username }}'s contents:'</v-card-title>
      <v-card-text>
        <v-list class="d-flex align-items-center justify-space-evenly">
          <v-list-item
            v-for="items in lists"
            :key="items.username"
            class="subtitle-1"
          >
          <v-card outlined height="100" width="200" rounded="lg">
           <h6> {{ items.content }}</h6>
            <v-icon small color="red" v-on:click="delete_content">{{
              items.icon
            }}</v-icon>
            </v-card>
          </v-list-item>
        </v-list>
      </v-card-text>
    </v-card>
    <v-card
      outlined
      rounded="lg"
      elevation="2"
      height="150"
      width="400"
      class="mx-auto mt-12"
    >
      <v-card-text>
        <v-form lazy-validation ref="form1">
          <h3 class="black--text">Adding Contents</h3>
          <v-row dense align="center" justify="center" class="mt-2">
            <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
              <v-text-field
                v-model="contentAdd"
                outlined
                dense
                label="Add Content"
                :rules="[(v) => !!v || 'Required.']"
              ></v-text-field>
            </v-col>
          </v-row>
          <v-layout justify-center>
            <v-btn
              color="warning"
              depressed
              class="mt-n2"
              tile
              @click="add_content()"
              >Add</v-btn
            >
          </v-layout>
        </v-form>
      </v-card-text>
    </v-card>
    <v-snackbar top color="error" :timeout="2000" v-model="alertSnackbar">
      Please Add Content.
    </v-snackbar>
  </div>
</template>

<script>
export default {
  data: () => ({
    contentAdd: "",
    lists: [
      {
        icon: "mdi-delete",
      },
    ],
    currentUser: {
      username: "Anish",
    },
    alertSnackbar: false,
  }),
  methods: {
    add_content() {
      if (this.$refs.form1.validate()) {
        this.lists.push({
          content: this.contentAdd,
        });
        this.$refs.form1.reset();
      } else {
        this.alertSnackbar = true;
      }
    },
    delete_content() {
      this.lists.pop(this.contentAdd);
    },
  },
};
</script>

<style></style>
