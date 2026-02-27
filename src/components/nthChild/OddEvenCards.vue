<template>
  <div>
    <v-card flat height="auto" width="100%" class="mainCard">
      <v-card class="block odd" outlined hover height="150" width="100"
        >1</v-card
      >
      <v-card outlined hover class="block even" height="150" width="100"
        >2</v-card
      >
      <v-card outlined hover class="block odd" height="150" width="100"
        >3</v-card
      >
      <v-card outlined hover class="block even" height="150" width="100"
        >4</v-card
      >
      <v-card outlined hover class="block odd" height="150" width="100"
        >5</v-card
      >
      <v-card outlined hover class="block even" height="150" width="100"
        >6</v-card
      >
    </v-card>
  </div>
</template>

<script>
export default {};
</script>

<style>
.block {
  margin: 10px;
}
.mainCard {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
}
.block:nth-child(odd) {
  background: red;
  color: white;
}
.block:nth-child(even) {
  background: blue;
  color: white;
}
</style>
