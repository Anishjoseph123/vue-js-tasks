<!-- <template>
  <div>
    <v-snackbar
      color="error"
      top
      centered
      rounded="lg"
      :timeout="2000"
      v-model="errorSnackbar"
      dark
      >Enter some Number</v-snackbar
    >

    <v-card height="auto" width="300" rounded="lg" class="mt-12 mx-auto">
      <v-card-title class="black--text">
        <h2 align="center">Vue Watchers</h2>
      </v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
            <v-text-field
              v-model="value1"
              outlined
              dense
              label="Enter a Number"
              :rules="[(v) => !!v || 'Required.']"
            ></v-text-field
          ></v-col> -->
<!-- <v-btn color="primary" depressed tile @click="multiply_number" class="mt-4"
          >Click</v-btn
        > -->
<!-- </v-row>
        <h3 class="black--text">Cube of the Number:{{ result }}</h3>
      </v-card-text>
    </v-card>
  </div>
</template> -->

<!-- <script>
export default {
  data: () => ({
    result: 0,
    value1: "",
    errorSnackbar: false,
  }), -->
<!-- //   methods: {
  //     multiply_number() {
  //         if(this.value1!=='')
  //       return this.result= this.value1 * 2;
  //       else{
  // this.errorSnackbar=true;
  //       }
  //     },
  //   },
  watch: {
    value1: function (val) {
      this.value1 == "" ? (this.errorSnackbar = true) : val;
      //   this.value1 = val;
      this.result = Math.pow(val, 3);
    },
    result: function (val) {
      this.result = val;
    },
  },
};
</script>

<style></style> -->

<template>
  <div>
    <v-card height="250"  width="300" class="mx-auto mt-12">
    
        <v-row dense>
          <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
            <v-text-field
              label="Value in Kilometres"
              v-model="kiloMetres"
              outlined
              dense
              class="mt-2"
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
            <v-text-field
              label="Value in Metres"
              v-model="metresValue"
              outlined
              dense
            ></v-text-field>
          </v-col>
        </v-row>
      
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    kiloMetres: 0,
    metresValue: 0,
  }),
  watch: {
    kiloMetres: function (v) {
      this.kiloMetres = v;
      this.metresValue = v * Math.pow(10, 3);
    },
    metresValue: function (x) {
      this.kiloMetres = x / 1000;
      this.metresValue = x;
    },
  },
};
</script>

<style></style>
