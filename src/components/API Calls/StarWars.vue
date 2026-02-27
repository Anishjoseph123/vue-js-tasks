<template>
  <div>
    <OverLay :overlay="overlay" />
    <v-toolbar dense flat width="100%" height="70">
      <v-toolbar-title class="text-uppercase subtitle-1 font-weight-bold">
        <v-img
          src="data:image/png;base64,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"
          alt="img"
          contain
          height="60"
          width="60"
        ></v-img>
      </v-toolbar-title>
    </v-toolbar>
    <v-card flat height="auto" width="100%">
      <v-data-table
        :headers="StarWarHeaders"
        :items="starWarsList"
        sort-by="episode_id"
        :height="height"
        dense
        :hide-default-footer="starWarsList.length == 0"
      >
        <template v-slot:[`item.created`]="{ item }">
          <div class="caption">
            {{ new Date(item.created).toLocaleString() }}
          </div>
        </template>
        <template v-slot:[`item.edited`]="{ item }">
          <div class="caption">
            {{ new Date(item.edited).toLocaleString() }}
          </div>
        </template>
        <template v-slot:[`item.release_date`]="{ item }">
          <div class="caption">
            {{ new Date(item.release_date).toLocaleString() }}
          </div>
        </template>
        <template v-slot:[`item.title`]="{ item }">
          <div class="caption font-weight-bold">{{ item.title }}</div>
        </template>
        <template v-slot:[`item.url`]="{ item }">
          <a :href="item.url" target="_blank">{{ item.url }}</a>
        </template>
        <template v-slot:[`item.actions`]="{ item }">
          <v-btn depressed small color="success" icon @click="viewInfo(item)">
            <v-icon small>mdi-eye</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card>
    <div>
      <ViewDialog
        :openDialog="openDialog"
        :StoreObj="StoreObj"
        @clicked="closeDialogEmit()"
      />
    </div>
  </div>
</template>

<script>
import OverLay from "../Extras/OverLay.vue";
import ViewDialog from "../Dialogs/ViewDialog.vue";
export default {
  components: {
    OverLay,
    ViewDialog,
  },
  data: () => ({
    height: 0,
    openDialog: false,
    overlay: false,
    starWarsList: [],
    StoreObj: {},
    StarWarHeaders: [
      { text: "ID", value: "episode_id" },
      { text: "Title", value: "title" },
      { text: "Director", value: "director" },
      { text: "Producer", value: "producer" },
      { text: "Created On", value: "created" },
      { text: "Edited On", value: "edited" },
      { text: "Released On", value: "release_date" },
      { text: "URL", value: "url" },
      { text: "Actions", value: "actions" },
    ],
  }),
  mounted() {
    this.getSwapi();
    this.height = window.innerHeight - 200;
  },
  methods: {
    async getSwapi() {
      this.overlay = true;
      await fetch("https://swapi.dev/api/films")
        .then((res) => res.json())
        .then((data) => {
          this.starWarsList = data.results;
          console.log("Responses:", this.starWarsList);
          this.overlay = false;
        })
        .catch((err) => {
          console.log("Error:", err);
        });
    },
    closeDialogEmit() {
      this.openDialog = false;
    },
    viewInfo(item) {
      this.openDialog = true;
      this.StoreObj = item;
    },
  },
};
</script>

<style>
a {
  text-decoration: none;
  font-weight: bold;
}
.v-data-table tr td {
  white-space: nowrap;
}
</style>
