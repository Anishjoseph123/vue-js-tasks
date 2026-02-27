<template>
  <!-- eslint-disable -->
  <div>
    <v-dialog
      v-model="openDialog"
      persistent
      max-width="800"
      height="auto"
      transition="scroll-y-reverse-transition"
    >
      <v-card flat height="auto" width="100%">
        <v-toolbar dense color="#474747" flat dark>
          <v-toolbar-title>
            <v-icon class="mr-1">mdi-information</v-icon> {{ StoreObj.title }}
          </v-toolbar-title>
          <v-spacer></v-spacer>
          <v-icon @click="close_dialog()">mdi-close-circle</v-icon>
        </v-toolbar>
        <!-- <v-card
          height="auto"
          max-width="500"
          class="mt-1"
          outlined
        > -->
        <v-card-text>
          <v-row dense align="center" justify="center">
            <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
              <v-row dense no-gutters>
                <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                  <div class="black--text font-weight-bold pa-2">
                    Description:
                    <span class="black--text caption">
                      {{ StoreObj.opening_crawl }}</span
                    >
                  </div>
                  <span class="warning--text pa-2 font-weight-bold">
                    <u> Characters({{ StoreObj.characters.length }}):</u></span
                  >
                  <div v-for="i in StoreObj.characters" :key="i.characters">
                    <a :href="i" target="_blank">{{ i }}</a>
                  </div>
                  <div class="success--text font-weight-bold">
                    <u> Vehicles({{ StoreObj.vehicles.length }}):</u>
                  </div>
                  <div v-for="u in StoreObj.vehicles" :key="u.vehicles">
                    <a :href="u" target="_blank">{{ u }}</a>
                  </div>
                  <div class="error--text font-weight-bold">
                    <u>Planets({{ StoreObj.planets.length }}):</u>
                  </div>
                  <div v-for="x in StoreObj.planets" :key="StoreObj.planets">
                    <a :href="x" target="_blank">{{ x }}</a>
                  </div>
                  <div class="teal--text font-weight-bold">
                    <u>StarShips({{ StoreObj.starships.length }}):</u>
                  </div>
                  <div
                    v-for="y in StoreObj.starships"
                    :key="StoreObj.starships"
                  >
                    <a :href="y" target="_blank">{{ y }}</a>
                  </div>

                  <div class="black--text font-weight-bold">
                    <u>Species({{ StoreObj.species.length }}):</u>
                  </div>
                  <div v-for="a in StoreObj.species" :key="StoreObj.species">
                    <a :href="a" target="_blank">{{ a }}</a>
                  </div>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
      <!-- </v-card> -->
    </v-dialog>
  </div>
</template>

<script>
/* eslint-disable */
export default {
  data: () => ({}),
  props: {
    openDialog: Boolean,
    StoreObj: Object,
  },
  mounted() {
    this.getSwapi();
  },
  methods: {
    close_dialog() {
      this.$emit("clicked");
    },
    async getSwapi() {
      this.overlay = true;
      await fetch("https://swapi.dev/api/films")
        .then((res) => res.json())
        .then((data) => {
          this.StoreObj = data.results;
          console.log("Dialog Responses:", this.StoreObj);
          this.overlay = false;
        })
        .catch((err) => {
          console.log("Error:", err);
        });
    },
  },
};
</script>

<style></style>
