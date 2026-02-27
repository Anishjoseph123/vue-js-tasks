<template>
  <div>
    <SnackBar v-if="renderComp" :SnackBarComponent="SnackBarComponent" />
    <OverLay :overlay="overlay" />
    <v-card flat height="auto" width="100%" dark>
      <v-app-bar
        color="#fff"
        flat
        fixed
        src="https://picsum.photos/1921/1080?random"
        dark
        extended
        extension-height="80"
      >
        <v-toolbar-title class="white--text">Weather Forecast</v-toolbar-title>
        <v-spacer></v-spacer>
        <p class="white--text subtitle-1 font-weight-bold mt-4">
          <v-icon :color="iconColor">{{ selectedIcon }}</v-icon>
          {{ currentTime }}
        </p>
      </v-app-bar>
      <v-card-text>
        <v-row align="center" justify="center" class="pa-2 mt-8">
          <v-col cols="6" lg="3" md="3" xl="3" sm="6" xs="6">
            <label style="color: white; font-weight: ; font-size: 16px"
              >Search a City *</label
            >
            <v-text-field
              dense
              class="pa-2 text-field"
              outlined
              rounded
              background-color="#111"
              placeholder="Search a City. *"
              v-model="cityName"
              :rules="[(v) => !!v || 'Enter a City.']"
            >
              <template v-slot:prepend-inner>
                <v-icon color="#fff" small class="mr-1 mt-1"
                  >mdi-magnify</v-icon
                >
              </template>
              <template v-slot:append>
                <v-btn
                  v-if="cityName !== null"
                  icon
                  small
                  color="#fff"
                  @click="cityName = null"
                >
                  <v-icon small>mdi-close-circle</v-icon>
                </v-btn>
              </template>
            </v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions class="mt-2 mr-1">
        <v-layout align-center justify-center>
          <v-btn color="primary" depressed dark @click="getWeather"
            >search</v-btn
          >
        </v-layout>
      </v-card-actions>
      <AnalogClock />
      <v-card
        height="auto"
        width="70%"
        outlined
        color="white"
        rounded="xl"
        class="mt-4 mx-auto"
        v-if="weatherData && cityName !== null"
      >
        <v-card-title class="text-center caption font-weight-bold">
          <div class="text-h5 black--text text-capitalize">
            {{ cityName }}({{ weatherData.name }})
          </div>
          <div class="text-h6 black--text">
            {{ weatherData.sys.country }}
          </div>
          <v-spacer></v-spacer>
          <!-- <div class="subtitle-1 black--text">
            Date:
            {{ convertUnixTimestampToDateTime(weatherData.dt) }}
          </div> -->
        </v-card-title>
        <v-card-text class="black--text" v-if="cityName !== null">
          <v-row dense align="center" justify="center">
            <v-col cols="12" lg="4" md="4" sm="8" xl="4" xs="8">
              <div>Weather Now: {{ weatherData.weather[0].main }}</div>
            </v-col>
            <v-col cols="12" lg="4" md="4" sm="8" xl="4" xs="8">
              <div>Description: {{ weatherData.weather[0].description }}</div>
            </v-col>
            <v-col cols="12" lg="4" md="4" sm="8" xl="4" xs="8">
              <div>
                <v-icon color="orange">mdi-weather-sunset-up</v-icon>
                Sunrise: {{ convertTimestamp(weatherData.sys.sunrise) }}
              </div>
            </v-col>
          </v-row>
          <v-row dense align="center" justify="center">
            <v-col cols="12" lg="4" md="4" sm="8" xl="4" xs="8">
              <div>
                <v-icon color="black">mdi-weather-sunset-down</v-icon>
                Sunset: {{ convertTimestamp(weatherData.sys.sunset) }}
              </div>
            </v-col>
            <v-col cols="12" lg="4" md="4" sm="8" xl="4" xs="8">
              <div>Timezone: {{ convertToUTC(weatherData.sys.timezone) }}</div>
            </v-col>
            <v-col cols="12" lg="4" md="4" sm="8" xl="4" xs="8">
              <div>
                Feels Like:{{ convertToCelsius(weatherData.main.feels_like) }}
                <sup>0</sup>C
              </div>
            </v-col>
          </v-row>
          <div>
            <v-icon color="orange">mdi-white-balance-sunny</v-icon>
            Temperature:{{ convertToCelsius(weatherData.main.temp) }}
            <sup>0</sup>C
          </div>
          <div>
            <v-icon color="black" class="rotate-icon">mdi-latitude</v-icon>
            Latitude:{{ weatherData.coord.lat }}
          </div>
          <div>
            <v-icon color="black" class="rotate-icon1">mdi-longitude</v-icon>
            Longitude:{{ weatherData.coord.lon }}
          </div>
          <div>
            <v-icon color="black">mdi-white-balance-sunny</v-icon>
            Humidity:{{ weatherData.main.humidity }}
          </div>
          <div>
            <v-icon color="black">mdi-gauge</v-icon>
            Pressure: {{ weatherData.main.pressure }}
          </div>
          <div>
            Maximum Temperature:
            {{ convertToCelsius(weatherData.main.temp_max) }}
            <sup>0</sup>C
          </div>
          <div>
            Minimum Temperature:
            {{ convertToCelsius(weatherData.main.temp_min) }}
            <sup>0</sup>C
          </div>
          <div>
            Clear Visibility upto: {{ convertToKm(weatherData.visibility) }}km
          </div>
          <div>
            <v-icon color="black">mdi-weather-windy</v-icon>
            Winds: {{ weatherData.wind.speed }} km/hr.
          </div>
        </v-card-text>
      </v-card>
    </v-card>
  </div>
</template>

<script>
import OverLay from "../Extras/OverLay.vue";
import SnackBar from "../Extras/SnackBar";
import moment from "moment";
import AnalogClock from "../Clock/AnalogClock.vue";
export default {
  components: {
    SnackBar,
    OverLay,
    AnalogClock,
  },
  data: () => ({
    area: "India",
    location: "Haryana",
    region: "Delhi",
    renderComp: true,
    SnackBarComponent: {},
    currentTimeOfDay: "",
    currentTime: null,
    overlay: false,
    cityName: null,
    apiKey: "bc08b2c5fd068ac7885fe44d0100899c",
    weatherData: null,
  }),
  computed: {
    selectedIcon() {
      // if (this.currentTimeOfDay === "morning") {
      //   return "mdi-weather-sunset-up";
      // } else if (this.currentTimeOfDay === "afternoon") {
      //   return "mdi-weather-sunny";
      // } else if (this.currentTimeOfDay === "evening") {
      //   return "mdi-white-balance-sunny";
      // } else if (this.currentTimeOfDay === "night") {
      //   return "mdi-weather-night";
      // }
      // return "mdi-emoticon-confused-outline";
      switch (this.currentTimeOfDay) {
        case "morning":
          return "mdi-weather-sunset-up";
        case "afternoon":
          return "mdi-weather-sunny";
        case "evening":
          return "mdi-white-balance-sunny";
        case "night":
          return "mdi-weather-night";
        default:
          return "mdi-emoticon-confused-outline";
      }
    },
    iconColor() {
      // if (this.currentTimeOfDay === "morning") {
      //   return "orange";
      // } else if (this.currentTimeOfDay === "afternoon") {
      //   return "yellow";
      // } else if (this.currentTimeOfDay === "evening") {
      //   return "#874";
      // } else if (this.currentTimeOfDay === "night") {
      //   return "black";
      // }
      // return "green";
      switch (this.currentTimeOfDay) {
        case "morning":
          return "orange";
        case "afternoon":
          return "#870";
        case "evening":
          return "#fff";
        case "night":
          return "black";
        default:
          return "green";
      }
    },
  },
  mounted() {
    setInterval(() => {
      this.getCurrentTime();
    }, 1000);
    this.getTimeOfLocation();
  },
  created() {
    this.determineTimeOfDay();
  },
  beforeDestroy() {
    clearInterval(this.getCurrentTime());
  },

  methods: {
    async getTimeOfLocation() {
      await fetch(
        `http://worldtimeapi.org/api/timezone/${this.area}/${this.location}/${this.region}`
      )
        .then((res) => res.json())
        .then((data) => console.log("Responses:", data))
        .catch((err) => console.log(err));
    },
    async getWeather() {
      this.overlay = true;
      await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${this.cityName}&appid=${this.apiKey}`
      )
        .then((data) => data.json())
        .then((res) => {
          console.log(res);
          this.weatherData = res;

          if (res.cod == "200") {
            this.$nextTick(() => {
              this.renderComp = false;
              this.SnackBarComponent = {
                SnackbarVmodel: true,
                SnackbarColor: "success",
                Top: true,
                timeout: 2000,
                SnackbarText: "Success",
              };
              this.renderComp = true;
            });
            this.overlay = false;
          } else if (res.cod !== "200") {
            this.$nextTick(() => {
              this.renderComp = false;
              this.SnackBarComponent = {
                SnackbarVmodel: true,
                SnackbarColor: "error",
                Top: true,
                timeout: 2000,
                SnackbarText: res.message,
              };
              this.renderComp = true;
            });
            this.overlay = false;
            console.log("Snackbar coming:", this.SnackBarComponent);
          }
        })
        .catch((err) => {
          this.$nextTick(() => {
            this.renderComp = false;
            this.SnackBarComponent = {
              SnackbarVmodel: true,
              SnackbarColor: "error",
              Top: true,
              timeout: 2000,
              SnackbarText: err,
            };
            this.renderComp = true;
          });
          console.log("Error:", err);
          this.overlay = false;
        });
    },
    convertToCelsius(kelvin) {
      return (kelvin - 273.15).toFixed(2);
    },
    convertTimestamp(timestamp) {
      const timestampInMs = timestamp * 1000;
      const date = new Date(timestampInMs);
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
      const ampm = hours >= 12 ? "PM" : "AM";
      const formattedTime = `${formattedHours}:${minutes
        .toString()
        .padStart(2, "0")} ${ampm}`;
      return formattedTime;
    },
    convertToUTC() {
      const date = new Date();
      return date.toString();
    },
    convertUnixTimestampToDateTime(unixTimestamp) {
      const date = new Date(unixTimestamp * 1000); // Convert to milliseconds
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Months are zero-based
      const day = date.getDate().toString().padStart(2, "0");
      const hours = date.getHours().toString().padStart(2, "0");
      const minutes = date.getMinutes().toString().padStart(2, "0");
      const seconds = date.getSeconds().toString().padStart(2, "0");
      const formattedDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      return formattedDateTime;
    },
    convertToKm(metreValue) {
      return metreValue / 1000;
    },
    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const mins = String(now.getMinutes()).padStart(2, "0");
      const sec = String(now.getSeconds()).padStart(2, "0");
      this.currentTime = `${hours}:${mins}:${sec}`;
    },
    determineTimeOfDay() {
      const currentHour = moment().hour();
      // if (currentHour >= 5 && currentHour < 12) {
      //   this.currentTimeOfDay = "morning";
      // } else if (currentHour >= 12 && currentHour < 17) {
      //   this.currentTimeOfDay = "afternoon";
      // } else if (currentHour >= 17 && currentHour < 20) {
      //   this.currentTimeOfDay = "evening";
      // } else {
      //   this.currentTimeOfDay = "night";
      // }
      switch (true) {
        case currentHour >= 5 && currentHour < 12:
          return (this.currentTimeOfDay = "morning");
        case currentHour >= 12 && currentHour < 17:
          return (this.currentTimeOfDay = "afternoon");
        case currentHour >= 17 && currentHour < 20:
          return (this.currentTimeOfDay = "evening");
        default:
          return (this.currentTimeOfDay = "night");
      }
    },
  },
};
</script>

<style>
.text-field {
  top: 60px;
}
.text-field::placeholder {
  color: white !important;
}
.rotate-icon {
  animation: rotate 2s linear infinite;
}
@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.rotate-icon1 {
  animation: rotate1 2s linear infinite;
}
@keyframes rotate1 {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(180deg);
  }
}
</style>
