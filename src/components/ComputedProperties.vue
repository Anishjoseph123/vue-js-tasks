<!-- <template>
  <div>
    <v-card class="mt-12 mx-auto" height="auto" width="300">
      <v-card-title>
        <h4>Computed Properties</h4>
      </v-card-title>
      <v-card-text class="blue--text">
        <h3>Original Message:{{ message }}</h3>
        <h3>Reversed Message:{{ reversed }}</h3>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    message: "Hello World",
  }),
  computed: {
    reversed: function () {
      return this.message.split("").reverse().join("");
    },
  },
};
</script>

<style></style> -->
<template>
  <div>
    <v-card outlined rounded="lg" height="250" width="300" class="mt-12 mx-auto">
      <v-card-title>
        <h4>Computed Properties</h4>
      </v-card-title>
      <v-card-text>
        <v-row dense>
          <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
            <v-text-field
              label="First name"
              outlined
              v-model="fName"
              dense
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
            <v-text-field
              label="Last name"
              v-model="lName"
              outlined
              dense
            ></v-text-field>
          </v-col>
        </v-row>
        <h3 class="black--text">Full Name: {{ fullName }}</h3>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    fName: "",
    lName: "",
  }),
  computed: {
    fullName: {
      get: function () {
        return this.fName + " " + this.lName;
      },
      set: function (name) {
        let fulname = name.split("");
        this.fName = fulname[0];
        this.lName = fulname[1];
      },
    },
  },
};
</script>

<style></style>
