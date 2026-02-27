<template>
  <div>
    <OverLay :overlay="overlay" />
    <v-card flat height="auto" width="100%">
      <v-card-text class="products">
        <v-card
          outlined
          hover
          height="300"
          max-width="300"
          v-for="i in listUsers"
          :key="i.id"
        >
          <div>
            <v-img
              :src="i.avatar_url"
              :alt="i.login"
              contain
              height="200"
              width="250"
              class="mx-auto mt-2"
            ></v-img>
          </div>
          <div class="subtitle-1 text-center">{{ i.id }}</div>
          <div class="subtitle-2 text-center text-capitalize">
            {{ i.login }}
          </div>
          <v-layout align-center justify-center>
            <v-btn
              color="red darken-4"
              dark
              link
              depressed
              small
              :href="'/userinfo/' + i.login"
            >
              <v-icon small class="mr-1">mdi-information</v-icon>
              get details</v-btn
            >
          </v-layout>
        </v-card>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
import OverLay from "../Extras/OverLay.vue";
export default {
  components: {
    OverLay,
  },
  data: () => ({
    listUsers: [],
    overlay: false,
  }),
  mounted() {
    this.fetchUsers();
  },
  methods: {
    async fetchUsers() {
      this.listUsers = [];
      this.overlay = true;
      await fetch("https://api.github.com/users")
        .then((res) => res.json())
        .then((data) => {
          setTimeout(() => {
            this.listUsers = data;
            this.overlay = false;
          }, 2000);

          console.log("Users List :", this.listUsers);
        })
        .catch((error) => console.log("Error:", error));
    },
  },
};
</script>
<style scoped>
.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
</style>
