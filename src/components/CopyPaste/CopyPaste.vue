<template>
  <div>
    <SnackBar v-if="renderComp" :SnackBarComponent="SnackBarComponent" />
    <v-card flat height="auto" width="100%">
      <v-toolbar dense dark elevation="0" flat color="#474747">
        <v-toolbar-title> CodeSandBox </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon color="#ggg">
          <v-icon>mdi-account</v-icon>
        </v-btn>
      </v-toolbar>
      <v-card
        height="auto"
        width="50%"
        outlined
        rounded="xl"
        class="mx-auto mt-4"
        dark
      >
        <v-layout align-end justify-end>
          <v-btn
            text
            color="#fff"
            class="mr-1"
            depressed
            id="copyBtn"
            @click="copyToClipBoard2"
          >
            Copy</v-btn
          >
        </v-layout>
        <v-card flat height="200">
          <v-card-text>
            <p style="color: white; font-weight: bold">{{ textToCopy }}</p>
          </v-card-text>
        </v-card>
      </v-card>
    </v-card>
  </div>
</template>

<script>
import SnackBar from "../Extras/SnackBar.vue";
export default {
  components: {
    SnackBar,
  },
  data: () => ({
    textToCopy: "<h1>Hello world</h1>",
    SnackBarComponent: {},
    renderComp: true,
  }),
  methods: {
    copyToClipBoard() {
      const tempTextArea = document.createElement("textarea");
      tempTextArea.value = this.textToCopy;
      document.body.appendChild(tempTextArea);
      tempTextArea.select();
      tempTextArea.setSelectionRange(0, 99999);
      document.execCommand("copy");
      document.body.removeChild(tempTextArea);
      this.$nextTick(() => {
        this.renderComp = false;
        this.SnackBarComponent = {
          SnackbarVmodel: true,
          SnackbarColor: "success",
          Top: true,
          SnackbarText: "Text copied to clip board",
        };
        this.renderComp = true;
      });
      console.log("Snackbar coming:", this.SnackBarComponent);
    },
    async copyToClipBoard2() {
      try {
        await navigator.clipboard.writeText(this.textToCopy);
        let copyBtn = document.getElementById("copyBtn");
        copyBtn.textContent = "Copied";
        this.$nextTick(() => {
          this.renderComp = false;
          this.SnackBarComponent = {
            SnackbarVmodel: true,
            SnackbarColor: "success",
            Top: true,
            SnackbarText: "Text copied to clip board",
          };
          this.renderComp = true;
        });
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 3000);
      } catch (error) {
        console.log("Error:", error);
        this.$nextTick(() => {
          this.renderComp = false;
          this.SnackBarComponent = {
            SnackbarVmodel: true,
            SnackbarColor: "error",
            Top: true,
            SnackbarText: error,
          };
          this.renderComp = true;
        });
      }
    },
  },
};
</script>

<style></style>
