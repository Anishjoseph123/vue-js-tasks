<template>
  <div>
    <OverLay :overlay="overlay" />
    <v-card flat height="auto" width="100%">
      <v-toolbar elevation="0" flat width="100%">
        <div class="navbar">
          <v-card-title class="subtitle-1">
            <v-img
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAgVBMVEX/////AAD/8/P/29v/39//W1v/8PD/6Oj/5eX/7Oz//Pz/n5//k5P/bW3/qqr/i4v/1tb/wcH/l5f/ycn/QED/h4f/ODj/SEj/IyP/srL/xMT/eHj/UlL/paX/YmL/e3v/LS3/Fhb/uLj/gYH/Zmb/0dH/r6//Jib/RET/DQ3/cnKBvIN8AAADUklEQVR4nO3ci1LaUBRG4YRLCMEgIQgiCIJiW9//AVtKRZhWJ/sk/Fun63sAJmvQnEtyiCIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAgy1pJv5emnU77VaeTpr1+0soy74uzyZK0vSuL7XBwdbPOV8vJwyauYvMwWa7y9c3VYLgtyl07TT5feFYO8mmlmqqm+aD8NJ3ZcNZo3JvZ8FNEXl8o7+DavbG8aN9e6Rt4f/HAOL73DHwWBMbxs19gRxIYxx23wm+iwluvwLkoMI7nToW3skKnL3EkC4zjnUvhjbDw0aVwIyzceAQmwsA4ThwK76SFdw6FA2nhwKFwIS1cOBQupYVLh0LVlO3AY8yXBsYxhc3LLJfXwAxWv5vRMl1e/b2Alrywb7u81kvNwp680LS+338BnUmtQv0637R2OvyJbesUjuSFO3thrb1V/aaiaeJ9vE30u6GFhbzQ9Cd3ciMsA0eOrbzQtFV6dqsPGzmG8kLTdZ4PZlnIskS/fBqHFwaNHGN5oem2+PeExDxyXMsLH+sVmkcO/W7bum6hceTQL/JN88x3ps07w8iRa/N+yRsotNyRn5Rxv60aKaw+cqyEbQemf6KPFnfDah/RlZW9aqiw9VTxI75qYfV5g347sYnC4kf1j/iKhanpRaOv91eamSZFHoU1R4uKd9A3+tGi6j3wn4W7B2ugw4hfY06TmL7/P/SzNtMq9qzQtLI80s+8Q1dPRVCfx+opbAVsGyFO6VfAIbsYmWlReU6/ixGwE2UeIU7p38E0vdS2LwwYIU7pX20z7nkHjRCn9K+b2J7MhI0Qp/RPZnqWyzOsId6jf35oesrdAId39sWF+sDouzRw4lBY98G8jX7iHTqBDnXlUFjrqbyZ/gFpFLWlhfrhMBLfTF0OeDV74PBjU4/ACx/LO6dfHe6Z3qipyee8RdTAbLMqn0DJ4cMDtyOIskKvQNl/ouNBWc2ZC4+zFke1Npcq0r/vdaa9uXDfpu0bGF36jup6kPvo7lJLxReP81zv6BXjvN573Ocm+bjQ7z1VkKSjstjO9z9ussi7s2m1d55up7Nuvtj/tMl8W5Sj1OOsYT0f/D6N96UBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPCf+gmPWjb5/XLbeQAAAABJRU5ErkJggg=="
              alt="img"
              height="50"
              width="50"
            ></v-img>
            YouTube</v-card-title
          >
          <v-spacer></v-spacer>
          <v-row dense align="center" justify="center" class="mt-5 ml-8 pa-2">
            <v-col cols="12" lg="6" md="6" sm="12" xl="6" xs="12">
              <v-text-field dense outlined rounded label="Search">
                <template v-slot:prepend-inner>
                  <v-icon small color="black" class="mt-1 mr-1"
                    >mdi-magnify</v-icon
                  >
                </template>
              </v-text-field>
            </v-col>
          </v-row>
          <v-btn color="black" icon depressed small>
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
          <v-menu transition="slide-y-transition" bottom class="mt-2" offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn icon color="black" dark v-bind="attrs" v-on="on">
                <v-icon small>mdi-account</v-icon>
              </v-btn>
            </template>
            <v-list subheader>
              <v-list-item v-for="i in items" :key="i.title">
                <v-list-item-title>
                  <v-icon color="black" small>{{ i.icon }}</v-icon>
                  {{ i.title }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
            <v-divider></v-divider>
            <v-list subheader>
              <v-btn text depressed color="error" dark small class="mx-5"
                >logout</v-btn
              >
            </v-list>
          </v-menu>
        </div>
      </v-toolbar>
      <v-card-text>
        <v-card flat width="100%" height="auto">
          <v-row dense align="center" justify="center">
            <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
              <v-row dense no-gutters>
                <v-col cols="12" lg="8" sm="12" md="6" xl="6" xs="12">
                  <iframe
                    width="100%"
                    height="800"
                    src="https://www.youtube.com/embed/1F3hm6MfR1k?si=O7fTv_jJ0-DPYa14"
                    title="YouTube video player"
                    frameborder="0"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                  ></iframe>
                </v-col>
                <v-col cols="12" lg="4" sm="12" md="6" xl="6" xs="12">
                  <v-card
                    v-for="i in videoData"
                    :key="i.snippet.channelId"
                    height="80"
                    max-width="350"
                    class="ml-4"
                    outlined
                    tile
                    elevation="2"
                  >
                    <div class="videoList">
                      <v-img
                        src="../../assets/logo.png"
                        height="80"
                        class="pa-2"
                        width="40"
                        contain
                      ></v-img>
                      <div>Jailer{{ i.params.part.channelTitle }}</div>
                      <div>Sun pictures{{ i.channel }}</div>
                    </div>
                  </v-card>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
import axios from "axios";
import OverLay from "../Extras/OverLay.vue";
export default {
  components: {
    OverLay,
  },
  data: () => ({
    videoData: [],
    overlay: true,
    apiKey: "AIzaSyA6HlMoi5VAs3tOczSqsmQuvTMDYIJVE28",
    videoId: "dQw4w9WgXcQ",
    baseUrl: "https://www.googleapis.com/youtube/v3/videos",
    items: [
      { title: "Subscriptions", icon: "mdi-youtube-subscription" },
      { title: "My Account", icon: "mdi-account" },
      { title: "Settings", icon: "mdi-cog" },
    ],
  }),
  mounted() {
    this.fetchYouTube();
  },
  methods: {
    async fetchYouTube() {
      const params = {
        key: this.apiKey,
        part: "snippet",
        id: this.videoId,
      };
      axios
        .get(this.baseUrl, { params })
        .then((response) => {
          this.videoData = response.data;
          console.log("Responses in videoData:", this.videoData);
        })
        .catch((err) => {
          console.log("Error:", err);
        });
    },
  },
};
</script>

<style>
.navbar {
  width: 100%;
  height: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}
.videoList {
  display: grid;
  grid-template-columns:repeat(3,1fr);
  gap: 5px;
  height: 20px;
  width: 100%;
}
</style>
