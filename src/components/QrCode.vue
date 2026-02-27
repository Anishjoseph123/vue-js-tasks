<template>
  <div>
    <v-card flat height="auto" width="100%" class="pa-4">
      <v-card-title>
        <div class="black--text font-weight-bold text-h5">
          How to Get Radio.ONE app in your mobile phone?
        </div>
      </v-card-title>
      <v-card-text>
        <v-row dense no-gutters class="pa-2">
          <v-col cols="12" lg="8" md="8" sm="12" xl="8" xs="12">
            <div class="black--text font-weight-bold subtitle-1">
              <div class="mt-4">
                1. Go to Google PlayStore or Apple Store and search for
                Radio.ONE.
              </div>
              <div class="mt-3">
                2. Install the App and Listen to Unlimited Radio Stations for
                free.
              </div>
              <div class="text-h6 mt-5">
                You can download Radio.ONE from the available Stores.
              </div>
              <v-card-actions
                class="d-flex align-ites-center justify-space-evenly mt-4"
              >
                <v-btn
                  depressed
                  link
                  color="#000"
                  dark
                  href="https://www.youtube.com"
                  target="_blank"
                >
                  <v-icon small color="#fff">mdi-google-play</v-icon> Google
                  Play</v-btn
                >
                <v-btn
                  depressed
                  link
                  color="#000"
                  dark
                  href="https://www.youtube.com"
                  target="_blank"
                >
                  <v-icon small color="#fff">mdi-apple</v-icon> App Store</v-btn
                >
              </v-card-actions>
            </div>
          </v-col>
          <!-- <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-img
              src="https://cdn.pixabay.com/photo/2013/07/12/14/45/qr-code-148732_1280.png"
              contain
              style="height: 200px; width: 350px"
            ></v-img> -->
          <canvas id="canvas" style="height: 250px; width: 300px"></canvas>
          <!-- </v-col> -->
        </v-row>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  mounted() {
    this.getQrCode();
  },
  methods: {
    getQrCode() {
      var QRCode = require("qrcode");
      var canvas = document.getElementById("canvas");
      QRCode.toCanvas(canvas, "https://www.youtube.com", function (error) {
        if (error) console.error(error);
        console.log("success!");
      });
    },
  },
};
</script>

<style></style>
