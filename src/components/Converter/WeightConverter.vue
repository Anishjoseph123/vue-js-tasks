<template>
  <div>
    <v-card outlined tile class="mx-auto mt-3" height="280" max-width="400">
      <v-card-text>
        <v-row dense align="center" justify="center">
          <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
            <v-row dense no-gutters class="pa-4">
              <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                <v-text-field
                  dense
                  label="Enter Weight Value"
                  outlined
                  v-model="inputValue"
                  :rules="[(v) => !!v || 'Required.']"
                >
                  <template v-slot:prepend-inner>
                    <v-icon small color="black" class="mt-1 mr-1"
                      >mdi-numeric</v-icon
                    >
                  </template>
                  <template v-slot:append>
                    <v-btn
                      color="black"
                      small
                      dark
                      icon
                      depressed
                      @click="inputValue = ''"
                    >
                      <v-icon small>mdi-close-circle</v-icon>
                    </v-btn>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                <v-select
                  @select="convertWeight"
                  label="From*"
                  :items="fromUnit"
                  dense
                  outlined
                  :rules="[(v) => !!v || 'Required.']"
                  v-model="fromVal"
                ></v-select>
              </v-col>
              <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                <v-select
                  @select="convertWeight"
                  label="To*"
                  :items="toUnit"
                  dense
                  outlined
                  :rules="[(v) => !!v || 'Required.']"
                  v-model="toVal"
                ></v-select>
              </v-col>
            </v-row>
            <span v-if="inputValue !== ''" class="black--text subtitle-2"
              >{{ inputValue }} {{ fromVal }} is approximately equal to
              {{ convertedValue }} {{ toVal }}</span
            >
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions :class="inputValue !== '' ? 'mt-n10' : 'mt-n12'">
        <v-layout align-center justify-center>
          <v-btn depressed color="success" dark>
            <v-icon small>mdi-weight-lifter</v-icon>
            Convert weight</v-btn
          >
        </v-layout>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    fromUnit: ["Kilograms (kg)", "Pounds (lb)", "Ounces (oz)"],
    toUnit: ["Kilograms (kg)", "Pounds (lb)", "Ounces (oz)"],
    inputValue: "",
    fromVal: "kg",
    toVal: "lb",
    conversions: {
      kg: { lb: 2.20462, oz: 35.27396 },
      lb: { kg: 0.453592, oz: 16 },
      oz: { kg: 0.0283495, lb: 0.0625 },
    },
  }),
  computed: {
    convertedValue() {
      if (this.fromVal == this.toVal) {
        return this.inputValue;
      } else {
        return (
          this.inputValue * this.conversions[this.fromVal][this.toVal]
        ).toFixed(2);
      }
    },
  },
  methods: {
    convertWeight() {
      this.convertedValue = (
        this.inputValue * this.conversions[this.fromVal][this.toVal]
      ).toFixed(2);
    },
  },
};
</script>

<style></style>
