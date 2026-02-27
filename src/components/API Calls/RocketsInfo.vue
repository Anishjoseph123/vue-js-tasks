<template>
  <div>
    <v-app-bar dense height="60" width="100%" color="#022" elevate-on-scroll>
      <v-app-bar-title>
        <v-img
          src="data:image/jpeg;base64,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"
          alt="img"
          height="80"
          width="150"
          contain
        ></v-img>
      </v-app-bar-title>
    </v-app-bar>
    <v-card flat height="auto" width="auto" class="listCards">
      <v-card
        v-for="x in rocketsList"
        :key="x.id"
        height="auto"
        max-width="400"
        outlined
        hover
        rounded="lg"
        class="mt-4 ml-4"
      >
        <div
          class="text-center subtitle-1 font-weight-bold text-uppercase pa-1"
        >
          {{ x.company }}
        </div>
        <v-carousel hide-delimiters :show-arrows="false" cycle height="auto">
          <v-carousel-item>
            <v-img
              :src="x.flickr_images[0]"
              height="200"
              width="350"
              contain
              class="mx-auto"
              style="border-radius: 10px"
            ></v-img>
          </v-carousel-item>
          <v-carousel-item>
            <v-img
              :src="x.flickr_images[1]"
              height="200"
              width="350"
              contain
              style="border-radius: 10px"
            ></v-img>
          </v-carousel-item>
        </v-carousel>
        <div
          class="subtitle-2 font-weight-bold text-uppercase text-center ma-2"
        >
          {{ x.name }}
        </div>
        <div class="subtitle-2 black--text ml-2">
          Country: <span class="font-weight-bold ml-1">{{ x.country }}</span>
        </div>
        <div class="subtitle-2 black--text ml-2">
          Type:
          <span class="text-capitalize">
            <v-icon color="#000">mdi-rocket-launch</v-icon>
            {{ x.type }}</span
          >
        </div>
        <div class="subtitle-2 black--text ml-2">
          Active:
          <span
            :class="x.active == true ? 'success--text' : 'error--text'"
            class="font-weight-bold text-uppercase"
            >{{ x.active }}</span
          >
        </div>
        <div class="subtitle-2 black--text ml-2">
          Stages:<span class="ml-1">{{ x.stages }}</span>
        </div>
        <div class="subtitle-2 black--text ml-2">
          First Flight On:
          <span class="ml-1">
            <v-icon color="#000">mdi-calendar-range</v-icon>
            {{ x.first_flight }}</span
          >
        </div>
        <div class="subtitle-2 black--text ml-2">
          Success Rate:
          <span
            class="ml-1"
            :class="x.success_rate_pct >= 50 ? 'success--text' : 'error--text'"
            >{{ x.success_rate_pct }}%</span
          >
        </div>
        <div class="subtitle-2 black--text ml-2">
          Boosters: <span>{{ x.boosters }}</span>
        </div>
        <div class="subtitle-2 black--text ml-2">
          Description:
          <span class="caption" style="word-break: normal">{{
            x.description
          }}</span>
        </div>
        <div class="subtitle-2 black--text ml-2">
          Cost Per Launch:
          <span class="caption font-weight-bold">{{ x.cost_per_launch }}</span>
        </div>
        <div class="subtitle-2 black--text ml-2">
          More Details:
          <span class="caption">
            <a :href="x.wikipedia" target="_blank">{{ x.wikipedia }}</a></span
          >
        </div>
      </v-card>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    rocketsList: [],
  }),
  mounted() {
    this.getRocketDetails();
  },
  methods: {
    async getRocketDetails() {
      await fetch("https://api.spacexdata.com/v4/rockets")
        .then((data) => data.json())
        .then((res) => {
          console.log("Rockets:", res);
          this.rocketsList = res;
        })
        .catch((err) => console.log("error:", err));
    },
  },
};
</script>

<style>
.listCards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 10px;
}
a {
  text-decoration: none;
  font-weight: bold;
}
</style>
