<template>
  <v-overlay :value="overlay" color="black">
    <v-progress-circular
      indeterminate
      color="yellow"
      size="100"
      :value="value"
      :rotate="360"
    >
      {{ value }}%</v-progress-circular
    >
  </v-overlay>
</template>
<script>
export default {
  props: {
    overlay: Boolean,
  },
  data: () => ({
    value: 0,
    interval: {},
  }),
  beforeDestroy() {
    clearInterval(this.interval);
  },
  mounted() {
    this.interval = setInterval(() => {
      if (this.value === 100) {
        return (this.value = 0);
      }
      this.value += 10;
    }, 1000);
  },
};
</script>

<style></style>
