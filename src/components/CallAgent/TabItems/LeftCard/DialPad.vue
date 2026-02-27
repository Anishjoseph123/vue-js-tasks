<template>
  <div>
    <div class="display">
      <v-row dense no-gutters>
        <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
          <v-text-field
            dense
            autofocus
            color="primary"
            v-model="display"
            @keypress="validateKeyPress"
          >
            <template v-slot:append>
              <v-btn
                icon
                depressed
                color="black"
                v-if="display !== ''"
                @click="cancelOneByOne"
              >
                <v-icon small>mdi-backspace</v-icon>
              </v-btn>
            </template>
          </v-text-field>
        </v-col>
      </v-row>
    </div>
    <div class="dialpad">
      <div
        v-for="digit in digits"
        :key="digit"
        class="button"
        @click="handleClick(digit)"
      >
        {{ digit }}
      </div>
    </div>
    <v-layout align-center justify-center class="mt-3 mr-16">
      <v-btn color="success" depressed fab>
        <v-icon>mdi-phone-hangup</v-icon>
      </v-btn>
    </v-layout>
  </div>
</template>

<script>
export default {
  data: () => ({
    digits: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"],
    display: "",
  }),
  methods: {
    handleClick(digit) {
      this.display += digit;
    },
    cancelOneByOne() {
      if (this.display.length > 0) {
        this.display = this.display.slice(0, -1);
      }
    },
    validateKeyPress(event) {
      // Get the pressed key code
      const keyCode = event.keyCode || event.which;

      // Prevent the default action for alphabetic characters
      if (
        (keyCode >= 65 && keyCode <= 90) ||
        (keyCode >= 97 && keyCode <= 122)
      ) {
        event.preventDefault();
      }
    },
  },
};
</script>

<style>
.dialpad {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
  max-width: 300px;
}
.button {
  /* border: 1px solid #ccc; */
  border-radius: 5px;
  background: #474747;
  color: #fff;
  padding: 10px;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin: 0;
}
.button:hover {
  background-color: #ddd;
  color: #000;
}
</style>
