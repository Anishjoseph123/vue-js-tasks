<template>
  <div>
    <v-card flat height="auto" width="100%">
      <v-toolbar
        dense
        flat
        :color="isDarkMode == true ? '#474747' : 'green darken-2'"
        height="60"
      >
        <v-toolbar-title class="font-weight-bold white--text"
          >Galleria</v-toolbar-title
        >
        <v-spacer></v-spacer>
        <v-row dense align="center" justify="center">
          <v-col cols="12" lg="4" md="3" sm="12" xl="3" xs="12">
            <v-text-field
              label="Search"
              dense
              shaped
              solo
              background-color="#fff"
              v-model="search"
              class="mt-9 pa-4"
              color="black"
            >
              <template v-slot:prepend-inner>
                <v-icon small color="black" class="mr-1 mt-1"
                  >mdi-magnify</v-icon
                >
              </template>
            </v-text-field>
          </v-col>
          <v-spacer></v-spacer>
          <v-btn icon color="#efefef" :class="themeClass" @click="toggleTheme">
            <v-icon>{{
              isDarkMode == false ? "mdi-weather-sunny" : "mdi-weather-night"
            }}</v-icon>
          </v-btn>
        </v-row>
      </v-toolbar>
      <v-card
        flat
        height="auto"
        width="100%"
        class="gridCards"
        :color="isDarkMode == true ? 'black' : 'white'"
      >
        <v-card
          height="250"
          max-width="380"
          v-for="x in imageList"
          :key="x.id"
          class="ml-6"
          outlined
          rounded="lg"
          hover
        >
          <div>
            <v-img
              :src="x.download_url"
              :alt="x.id"
              height="130"
              width="150"
              contain
              class="mx-auto mt-3"
            ></v-img>
          </div>
          <div class="subtitle-1 black--text">{{ x.id }}.</div>
          <div class="subtitle-2 font-weight-bold text-uppercase orange--text">
            Author: {{ x.author }}
          </div>
          <div class="imageUrl caption font-weight-bold black--text">
            URL:
            <v-tooltip color="#111" bottom right>
              <template v-slot:activator="{ on, attrs }">
                <a
                  v-on="on"
                  v-bind="attrs"
                  :href="x.url"
                  target="_blank"
                  download="true"
                  >{{ x.url }}</a
                >
              </template>
              <span>View Image in a new tab</span>
            </v-tooltip>
          </div>
        </v-card>
      </v-card>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    search: null,
    isDarkMode: false,
    imageList: [],
  }),
  computed: {
    themeClass() {
      return this.isDarkMode ? "dark mode" : "light mode";
    },
  },
  //   mounted() {
  //     this.getImages();
  //   },
  methods: {
    async getImages() {
      await fetch("https://picsum.photos/v2/list")
        .then((res) => res.json())
        .then((data) => {
          this.imageList = data;
          console.log("Responses:", data);
        });
    },
    toggleTheme() {
      this.isDarkMode = !this.isDarkMode;
      //   if (this.isDarkMode == false) {
      //     console.log("light mode");
      //   } else {
      //     console.log("dark mode");
      //   }
      console.log(this.isDarkMode == false ? "Light Mode" : "Dark Mode");
      console.log("Light mode or dark mode?", this.isDarkMode);
    },
  },
};
</script>

<style>
.gridCards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  top: 1px;
}
.imageUrl {
  max-width: 200px;
  overflow: hidden;
  text-overflow: "More";
  white-space: nowrap;
}
.imageUrl:hover {
  overflow: visible;
}
.imageUrl a {
  text-decoration: none;
}
</style>
