<template>
  <div>
    <v-badge
      bordered
      bottom
      dot
      class="mt-2"
      offset-x="20"
      offset-y="10"
      :color="onlineStatus === true ? 'green' : 'red'"
    >
      <v-avatar size="60" class="ml-4">
        <v-img src="https://cdn.vuetifyjs.com/images/lists/2.jpg"></v-img>
      </v-avatar>
    </v-badge>
    <div class="mt-n10" style="margin-left: 85px; font-weight: bold">Raj</div>
    <div class="ml-6 mt-4 font-weight-bold">
      {{ onlineStatus === true ? "Online" : "Offline" }}
    </div>
    <div v-if="onlineStatus == false">Last seen {{ lastSeenText }}</div>
  </div>
</template>

<script>
import moment from "moment";
export default {
  data: () => ({
    onlineStatus: navigator.onLine ? true : false,
    options: {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    },
    lastSeen: null,
  }),

  // mounted() {
  //   this.onlineStatus;
  //   this.lastSeen;
  // },
  computed: {
    lastSeenText() {
      // const currentTime = new Date();
      // const lastSeenTime =
      //   this.onlineStatus === true
      //     ? null
      //     : currentTime.toLocaleString(undefined, this.options);
      // return `${lastSeenTime}`;
      if (this.lastSeen) {
        const lastSeenMoment = moment(this.lastSeen);
        const now = moment();

        // if (this.onlineStatus) {
        //   return "Now";
        // }

        if (now.diff(lastSeenMoment, "days") < 1) {
          return lastSeenMoment.fromNow();
        }
        //  else if (now.diff(lastSeenMoment, "days") < 7) {
        //   return lastSeenMoment.format("dddd");
        // }
        else {
          return lastSeenMoment.format("ll");
        }
      } else {
        return "hidden by Raj ";
      }
    },
  },
};
</script>

<style></style>
