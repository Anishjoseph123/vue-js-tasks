<template>
  <div>
    <v-card flat height="auto" width="100%">
      <v-toolbar dense color="blue darken-1">
        <v-toolbar-title class="white--text">Dynamic Page</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-tooltip bottom color="#012">
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              v-on="on"
              v-bind="attrs"
              dark
              text
              depressed
              color="white"
              class="mt-2"
              small
              @click="goBack"
            >
              <v-icon small>mdi-home</v-icon>
            </v-btn>
          </template>
          <span>Go to Home Page</span>
        </v-tooltip>
      </v-toolbar>
      <v-card-text>
        <DynamicList />
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
import DynamicList from "@/components/DynamicPageItems/DynamicList.vue";
export default {
  components: {
    DynamicList,
  },
  data: () => ({}),
  methods: {
    goBack() {
      this.$router.push("/");
    },
  },
};
</script>

<style></style>
