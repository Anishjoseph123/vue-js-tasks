<template>
  <div>
    <v-card
      tile
      outlined
      class="mx-auto mt-3"
      elevation="0"
      height="200"
      max-width="400"
    >
      <v-row dense align="center" justify="center" class="pa-5">
        <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
          <v-text-field
            label="Enter Amount(in Rupees)"
            prefix="₹"
            color="purple"
            dense
            outlined
            :rules="(v) => !!v || 'Enter INR Amount to continue.'"
            v-model="rupeeVal"
            @input="convertCurrency"
          >
            <template v-slot:prepend-inner>
              <v-icon small color="success">mdi-cash-multiple</v-icon>
            </template>
            <template v-slot:append v-if="rupeeVal !== ''">
              <v-btn
                small
                depressed
                icon
                color="black"
                dark
                @click="rupeeVal = ''"
              >
                <v-icon small class="mt-1">mdi-close-circle</v-icon>
              </v-btn>
            </template>
          </v-text-field>
        </v-col>

        <v-col
          cols="12"
          lg="12"
          md="12"
          xl="12"
          sm="12"
          xs="12"
          v-if="rupeeVal !== ''"
        >
          <span class="black--text font-weight-bold"
            >INR ₹{{ rupeeVal }} amount in U.S. Dollars is: ${{
              convertedAmount
            }}
            USD
          </span>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    rupeeVal: "",
    exchangeRate: 0.014,
  }),
  computed: {
    convertedAmount() {
      return (this.rupeeVal * this.exchangeRate).toFixed(2);
    },
  },
  methods: {
    convertCurrency() {
      return (this.rupeeVal * this.exchangeRate).toFixed(2);
    },
  },
};
</script>

<style></style>
