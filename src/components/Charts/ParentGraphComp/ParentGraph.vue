<!-- <template>
  <div>
    <BarChart :chart-data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import BarChart from '../ChildGraphComp/BarChart.vue';

export default {
  components: {
    BarChart,
  },
  data() {
    return {
      chartData: {
        labels: [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
        ],
        values: [65, 59, 80, 81, 56, 55, 40],
      },
      chartOptions: {
        chartOptions: {
          responsive: true, // Makes the chart responsive to window resizing
          maintainAspectRatio: false, // Keeps the chart aspect ratio when resizing

          title: {
            display: true,
            text: "Chart Title",
          },

          legend: {
            display: true, // Shows/hides the legend
            position: "top", // Possible values: 'top', 'bottom', 'left', 'right'
          },

          scales: {
            xAxes: [
              {
                scaleLabel: {
                  display: true,
                  labelString: "X Axis Label",
                },
              },
            ],
            yAxes: [
              {
                scaleLabel: {
                  display: true,
                  labelString: "Y Axis Label",
                },
                ticks: {
                  beginAtZero: true, // Starts the Y-axis scale from zero
                },
              },
            ],
          },

          tooltips: {
            mode: "index", // Interactions mode: 'index', 'nearest', 'label', or 'x'
            intersect: false, // If true, the tooltip mode applies only on the element that intersects the point
          },

          // Additional options...
        },
      },
    };
  },
};
</script> -->
<template>
  <div>
    <div>
      <h4 style="text-align: center">Graph example.</h4>
      <canvas id="myChart"></canvas>
    </div>
  </div>
</template>
<script>
import { Chart } from "chart.js/auto";
export default {
  data: () => ({}),
  mounted() {
    const ctx = document.getElementById("myChart");

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
        datasets: [
          {
            label: "# of Votes",
            data: [12, 19, 3, 5, 2, 3],
            borderWidth: 1,
          },
        ],
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });
  },
};
</script>
