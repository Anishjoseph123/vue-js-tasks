<template>
  <div>
    <v-card flat height="auto" width="100%" class="mt-3">
      <v-card-text>
        <v-row dense>
          <v-col cols="12" lg="3" md="4" sm="12" xl="4" xs="12">
            <RightCard />
          </v-col>
          <v-col cols="12" lg="6" md="4" sm="12" xl="4" xs="12">
            <v-tabs
              hide-slider
              v-model="tab"
              active-class="currentTab white--text"
            >
              <v-tab
                v-for="i in tabItems"
                :key="i"
                class="caption black--text text-capitalize"
                >{{ i }}</v-tab
              >
            </v-tabs>
            <v-tabs-items v-model="tab">
              <v-tab-item>
                <LeadHistory />
              </v-tab-item>
              <v-tab-item>
                <v-chip
                  class="ma-2"
                  close
                  color="cyan"
                  label
                  text-color="white"
                >
                  <v-icon left> mdi-twitter </v-icon>
                  New Tweets
                </v-chip>
              </v-tab-item>
              <v-tab-item>
                <v-alert border="top" color="red lighten-2" dark>
                  I'm an alert with a top border and red color
                </v-alert>
              </v-tab-item>
              <v-tab-item>
                <v-img
                  lazy-src="https://picsum.photos/id/11/10/6"
                  max-height="150"
                  max-width="250"
                  class="mx-auto mt-16"
                  src="https://picsum.photos/id/11/500/300"
                ></v-img>
              </v-tab-item>
            </v-tabs-items>
          </v-col>
          <v-col cols="12" lg="3" md="4" sm="12" xl="4" xs="12">
            <LeftCard />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
import RightCard from "./TabItems/RightCard/RightCard.vue";
import LeadHistory from "./TabItems/LeadHistory.vue";
import LeftCard from "./TabItems/LeftCard/LeftCard.vue";
export default {
  components: {
    LeadHistory,
    RightCard,
    LeftCard,
  },
  data: () => ({
    tab: null,
    tabItems: [
      "Lead History",
      "Lead Information",
      "Other Information",
      "Comments",
    ],
  }),
};
</script>

<style>
.currentTab {
  font-weight: bold !important;
  font-size: 16px;
  background: lightskyblue;
  border-radius: 5px;
  height: 41px;
}
</style>
