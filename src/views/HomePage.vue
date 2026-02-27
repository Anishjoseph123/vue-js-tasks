<template>
  <div>
    <v-card flat>
      <v-app-bar flat light dense color="#970747" fixed>
        <v-toolbar-title class="white--text text-uppercase font-weight-bold"
          >geekcoder</v-toolbar-title
        >
        <v-spacer></v-spacer>
        <span class="text-h6">Hi User</span>
        <template v-slot:extension>
          <v-tabs
            slider-color="yellow"
            slider-size="3"
            v-model="tab"
            fixed-tabs
          >
            <v-tab
              v-for="item in tabItems"
              :key="item.text"
              class="white--text"
              @click="navigate_routes(item)"
            >
              {{ item.text }}
            </v-tab>
          </v-tabs>
        </template>
      </v-app-bar>
      <v-tabs-items v-model="tab">
        <v-tab-item v-for="item in tabItems" :key="item.text" transition="scroll-y-reverse-transition">
          <router-view />
        </v-tab-item>
      </v-tabs-items>
    </v-card>
  </div>
</template>
<script>
export default {
  data: () => ({
    tab: null,
    tabItems: [
      { text: "Home", to: "/about" },
      { text: "Projects", to: "/ab" },
      { text: "About Me", to: "/about" },
      { text: "Contact Me", to: "/ab" },
    ],
  }),
  methods: {
    navigate_routes(item) {
      this.$router.push(item.to);
    },
  },
};
</script>
<style scoped>
/* 
@import url('https://fonts.googleapis.com/css2?family=Merriweather:ital@1&display=swap');
*{
  font-family: 'Merriweather', serif;
} */
</style>
