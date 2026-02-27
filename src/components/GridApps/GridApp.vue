<!-- focus through each text field in a grid view using up and down arrow keys. -->
<template>
  <v-container class="mt-12" ref="root">
    <v-row no-gutters>
      <v-col v-for="n in 9" :key="n.id" cols="12" sm="12" lg="4">
        <v-card class="pa-2" flat>
          <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
            <v-text-field
              dense
              outlined
              solo
              label="Type Here.."
              id="textfields"
            ></v-text-field
          ></v-col>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data: () => ({
    selectedId: 0,
  }),
  methods: {
    handle_focus() {
      document.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;

        const focusElem = document.querySelector(":focus");
        const tabElements = [...document.querySelectorAll("#textfields")];
        const tabElementsCount = tabElements.length - 1;
        if (!tabElements.includes(focusElem)) return;
        e.preventDefault();
        const focusIndex = tabElements.indexOf(focusElem);
        let elemToFocus;
        if (e.key === "ArrowUp") {
          elemToFocus =
            tabElements[focusIndex > 0 ? focusIndex - 1 : tabElementsCount];

          console.log("up key");
        }
        if (e.key === "ArrowDown") {
          elemToFocus =
            tabElements[focusIndex < tabElementsCount ? focusIndex + 1 : 0];
          console.log("down");
        }

        elemToFocus.focus();
      });

      // });
    },
  },
  mounted() {
    this.handle_focus();
  },
};
</script>
<style></style>
