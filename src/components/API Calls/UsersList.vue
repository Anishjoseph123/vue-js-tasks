<template>
  <div>
    <v-card flat height="auto" width="auto">
      <v-card-title class="blue--text text-center"> Users Data </v-card-title>
      <v-card-text>
        <v-data-table
          :headers="headers"
          :items="userObj"
          :items-per-page="10"
          dense
          class="pa-2"
        >
          <template v-slot:[`item.login`]="{ item }">
            <span class="subtitle-1 black--text text-capitalize">{{
              item.login
            }}</span>
          </template>
          <template v-slot:[`item.avatar_url`]="{ item }">
            <v-img
              :src="item.avatar_url"
              alt="img"
              height="50"
              width="100"
              contain
            ></v-img>
          </template>
          <template v-slot:[`item.id`]="{ item }">
            <span class="subtitle-1">{{ item.id }}.</span>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </div>
</template>
<script>
export default {
  data: () => ({
    userObj: [],
    listObj: [],
    headers: [
      { text: "SL NO", value: "id", sortable: false, align: "start" },
      { text: "Name", value: "login", sortable: false, align: "start" },
      { text: "Photo", value: "avatar_url", sortable: false, align: "start" },
    ],
  }),
  mounted() {
    this.get_users();
  },
  methods: {
    async get_users() {
      const res = await window.fetch("https://api.github.com/users");
      let response = await res.json();
      this.userObj = response;
      console.log(this.userObj);
    },
  },
};
</script>
