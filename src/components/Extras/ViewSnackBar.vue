<template>
  <div>
    <SnackBar v-if="renderComp" :SnackBarComponent="SnackBarComponent" />
    <v-card
      outlined
      tile
      class="mx-auto mt-10 pa-4"
      height="200"
      max-width="400"
    >
      <v-card-actions>
        <v-layout align-center justify-center>
          <v-tooltip bottom color="#877" right>
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                v-on="on"
                v-bind="attrs"
                depressed
                dark
                color="#874"
                @click="viewSnackBar"
                >click</v-btn
              >
            </template>
            <span>View Snack bar</span>
          </v-tooltip>
        </v-layout>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
import SnackBar from "../Extras/SnackBar";
export default {
  components: {
    SnackBar,
  },
  data: () => ({
    renderComp: true,
    SnackBarComponent: {},
  }),
  methods: {
    viewSnackBar() {
      this.renderComp = false;
      this.$nextTick(() => {
        this.SnackBarComponent = {
          SnackbarVmodel: true,
          SnackbarColor: "success",
          Top: true,
          timeout: 3000,
          SnackbarText: "Success",
        };
        this.renderComp = true;
      });
      console.log("Snackbar Coming:", this.SnackBarComponent);
    },
  },
};
</script>

<style></style>
