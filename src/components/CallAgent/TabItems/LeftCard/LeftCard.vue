<template>
  <div>
    <v-card flat height="auto" width="100%">
      <v-card outlined height="110" max-width="400">
        <v-row dense no-gutters>
          <v-col cols="12" lg="5" md="4" sm="12" xl="4" xs="12">
            <v-img
              src="https://cdn.vuetifyjs.com/images/cards/girl.jpg"
              alt="img"
              height="90"
              width="120"
              class="ma-2"
              style="border-radius: 5px"
              contain
            ></v-img>
            <!--
              openai key:
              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 -->
          </v-col>
          <v-col
            cols="12"
            lg="7"
            md="7"
            sm="12"
            xl="7"
            xs="12"
            class="pa-1 mb-2"
          >
            <div class="caption text-uppercase font-weight-bold">
              Rafia Abdul
            </div>
            <div class="caption">
              <!-- <v-icon small color="error font-weight-bold">mdi-email</v-icon> -->
              rafia@gmail.com
            </div>
            <div class="caption font-weight-bold success--text">ACTIVE</div>
          </v-col>
        </v-row>
      </v-card>
      <v-card flat height="80" max-width="400">
        <v-layout align-center justify-center class="mt-2">
          <v-btn color="error" fab depressed dark>
            <v-icon>mdi-phone-hangup</v-icon>
          </v-btn>
        </v-layout>
      </v-card>
      <v-card flat height="auto" width="100%">
        <div class="subtitle-2 text-center">Calling Priorities</div>
        <v-card
          outlined
          rounded="lg"
          height="75"
          max-width="400"
          v-for="i in phoneNumbers"
          :key="i.phoneNum"
          class="pa-2 mt-2"
        >
          <v-row dense>
            <v-col cols="12" lg="10" md="10" sm="12" xl="9" xs="12">
              <div class="font-weight-bold">{{ i.numberType }}</div>
              <div class="caption">{{ i.phoneNum }}</div>
            </v-col>
            <v-col cols="12" lg="2" md="2" xl="3" sm="12" xs="12">
              <v-btn
                small
                color="success"
                depressed
                fab
                class="mt-2"
                @click="toggleComponent"
              >
                <v-icon>mdi-phone</v-icon>
              </v-btn>
            </v-col>
          </v-row>

          <!-- <v-layout align-end justify-end> </v-layout> -->
        </v-card>
        <v-btn
          color="#54CFCAFF"
          dark
          class="glowing-button mt-3"
          @mouseover="startGlow"
          @mouseout="stopGlow"
          :class="{ glow: isGlowing }"
        >
          Click
        </v-btn>
        <v-row>
          <v-col>
            <v-dialog
              ref="dialog"
              v-model="modal"
              :return-value.sync="date"
              persistent
              width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="date"
                  label="Picker in dialog"
                  prepend-icon="mdi-calendar"
                  readonly
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-date-picker v-model="date" scrollable color="#875">
                <v-spacer></v-spacer>
                <v-btn text color="primary" @click="modal = false">
                  Cancel
                </v-btn>
                <v-btn text color="primary" @click="$refs.dialog.save(date)">
                  OK
                </v-btn>
              </v-date-picker>
            </v-dialog>
          </v-col>
        </v-row>
      </v-card>
      <v-layout align-center justify-center class="mt-2">
        <v-btn icon color="#111" depressed dark @click="toggleComponent"
          ><v-icon>mdi-dialpad</v-icon>
        </v-btn>
      </v-layout>
      <DialPad v-if="DialPadVisible" />
    </v-card>
  </div>
</template>

<script>
import DialPad from "./DialPad.vue";
export default {
  components: {
    DialPad,
  },
  data: () => ({
    date: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substring(0, 10),
    modal: false,
    isGlowing: false,
    DialPadVisible: false,
    phoneNumbers: [
      { numberType: "Primary Contact Number", phoneNum: "971-6233525" },
      { numberType: "Employer Phone", phoneNum: "971-6222325" },
      { numberType: "Residence Number", phoneNum: "971-6238325" },
      { numberType: "Business Number", phoneNum: "971-6243325" },
    ],
  }),
  methods: {
    toggleComponent() {
      this.DialPadVisible = !this.DialPadVisible;
    },
    startGlow() {
      this.isGlowing = true;
    },
    stopGlow() {
      this.isGlowing = false;
    },
  },
};
</script>
<style>
.glowing-button {
  position: relative;
  transition: transform 0.2s, box-shadow 0.2s;
}

.glow {
  animation: glow-animation 1s infinite alternate;
  box-shadow: 0 0 10px #eaaf1c;
}

@keyframes glow-animation {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.1);
  }
}
</style>
