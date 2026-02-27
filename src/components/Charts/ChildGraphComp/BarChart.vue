<template>
  <div>
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script>
import { Line } from "vue-chartjs";
export default {
  extends: Line,
  props: ["options", "chartData"],
  mounted() {
    this.renderChart();
  },
  methods: {
    renderChart() {
      if (this.chartData) {
        this.renderChart(
          {
            labels: this.chartData.labels,
            datasets: [
              {
                label: "API Data",
                backgroundColor: "rgba(75, 192, 192, 0.2)",
                borderColor: "rgba(75, 192, 192, 1)",
                data: this.chartData.values,
              },
            ],
          },

          {
            responsive: true,
            maintainAspectRatio: false,
          }
        );
      }
    },
  },
};
</script>

<style></style>
