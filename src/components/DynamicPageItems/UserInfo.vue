<template>
  <div>
    <v-card flat height="auto" width="100%">
      <v-toolbar dense flat>
        <v-toolbar-title>
          <div>Profile Details of {{ userData.name }}</div>
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-tooltip bottom color="#111">
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              v-on="on"
              v-bind="attrs"
              dark
              depressed
              color="primary"
              small
              @click="goToUsersPage"
              class="backBtn"
            >
              <v-icon small>mdi-arrow-left-bold</v-icon>back</v-btn
            >
          </template>
          <span>Go Back</span>
        </v-tooltip>
      </v-toolbar>
      <v-card
        height="auto"
        max-width="600"
        class="mt-2 ml-2"
        hover
        rounded="lg"
        color="#CCC"
        v-if="userData"
      >
        <v-card-text>
          <v-img
            :src="userData.avatar_url"
            :alt="userData.login"
            height="200"
            width="250"
            contain
            class="mx-auto"
          ></v-img>
          <div class="black--text subtitle-1 mt-4">ID:{{ userData.id }}</div>
          <div class="text-uppercase subtitle-2 black--text">
            <span class="text-capitalize"> Name:</span> {{ userData.name }}
          </div>
          <div class="black--text subtitle-1">
            Short Name:{{ userData.login }}
          </div>
        </v-card-text>
      </v-card>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    userData: null,
  }),
  created() {
    this.getUsers();
  },
  methods: {
    async getUsers() {
      try {
        const userId = this.$route.params.id;
        const response = await window.fetch(
          `https://api.github.com/users/${userId}`
        );
        this.userData = await response.json();
        console.log("User Details:", this.userData);
      } catch (error) {
        console.log(error);
      }
    },
    goToUsersPage() {
      this.$router.push("/userslist");
    },
  },
};
</script>

<style>
.backBtn {
  transition: transform 0.2s ease-in-out;
}
.backBtn:hover {
  transform: scale(1.05);
  background-color: green !important;
}
</style>
