<template>
  <div class="d-flex align-items-center justify-space-evenly mt-12">
    <!-- <v-card flat height="auto" width="auto"> -->
    <v-card height="200" width="200" outlined shaped>
      <v-card-title v-for="ress in res" :key="ress">
        <h5>{{ ress }}</h5>
      </v-card-title>
    </v-card>
    <v-card height="200" outlined width="200" shaped>
      <v-card-title v-for="todo in todos" :key="todo">
        <h4>{{ todo }}</h4>
      </v-card-title>
    </v-card>
    <!-- </v-card> -->
  </div>
</template>
<script>
import { API, graphqlOperation } from "aws-amplify";
import { createTodo } from "@/graphql/mutations";
import { listTodos } from "@/graphql/queries";
export default {
  data: () => ({}),
  methods: {
    async create_todos() {
      let res = await API.graphql(
        graphqlOperation(createTodo, {
          input: {
            name: "First todo",
          },
        })
      );
      console.log(res);
    },
    async get_todos() {
      let todos = await API.graphql(graphqlOperation(listTodos));
      let response=JSON.parse(todos.data)
      console.log(response);
    },
  },
  created() {
    this.create_todos();
    this.get_todos();
  },

};
</script>
