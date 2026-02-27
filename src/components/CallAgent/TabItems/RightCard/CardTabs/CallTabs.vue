<template>
  <div>
    <v-card outlined height="auto" max-width="400" class="mt-2 overflow-auto">
      <!-- <v-card-text>
        <v-toolbar dense color="white" extended> -->
      <v-tabs v-model="tab" hide-slider active-class="tabActive black--text">
        <v-tab
          dark
          v-for="i in callTabs"
          :key="i"
          class="text-capitalize"
          style="font-size: 12px"
          >{{ i }}</v-tab
        >
        <v-spacer></v-spacer>
        <v-btn class="pt-3" icon color="success"
          ><v-icon small>mdi-magnify</v-icon></v-btn
        >
      </v-tabs>
      <v-tabs-items v-model="tab">
        <v-tab-item>
          <UpcomingCalls />
        </v-tab-item>
        <v-tab-item> hi anish </v-tab-item>
        <v-tab-item> hi sachin</v-tab-item>
      </v-tabs-items>

      <!-- </v-toolbar>
      </v-card-text> -->
    </v-card>
  </div>
</template>

<script>
import UpcomingCalls from "./UpcomingCalls.vue";
export default {
  components: {
    UpcomingCalls,
  },
  data: () => ({
    tab: null,
    callTabs: ["Upcoming", "Missed", "Rescheduled"],
  }),
};
</script>

<style>
.tabActive {
  background: lightblue;
  border-radius: 5px;
}
</style>
