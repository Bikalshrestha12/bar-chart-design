// Shared colors for consistency
const colors = [
  "#4e73df",
  "#1cc88a",
  "#36b9cc",
  "#f6c23e",
  "#e74a3b",
  "#858796",
  "#5a5c69",
];

// Bar Chart with Custom Tooltip
const barChartCustomTooltip = new Chart(
  document.getElementById("barChartCustomTooltip").getContext("2d"),
  {
    type: "bar",
    data: {
      labels: ["January", "February", "March", "April", "May", "June", "July"],
      datasets: [
        {
          label: "Sales",
          data: [65, 59, 80, 81, 56, 55, 40],
          backgroundColor: colors,
          borderColor: colors,
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          titleFont: {
            size: 16,
            family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
          },
          bodyFont: {
            size: 14,
            family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
          },
          padding: 10,
          cornerRadius: 4,
          callbacks: {
            title: function (tooltipItems) {
              return tooltipItems[0].label + " Sales Data";
            },
            label: function (tooltipItem) {
              return "Value: " + tooltipItem.raw + " units";
            },
            afterLabel: function (tooltipItem) {
              return "Additional Info: Click for details";
            },
          },
        },
        legend: {
          display: true,
          position: "top",
          labels: { font: { size: 14 }, color: "#333" },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: "#333" } },
        y: {
          grid: { color: "rgba(0, 0, 0, 0.1)" },
          ticks: { color: "#333", beginAtZero: true },
        },
      },
    },
  }
);

// Doughnut Chart
const doughnutChart = new Chart(
  document.getElementById("doughnutChart").getContext("2d"),
  {
    type: "doughnut",
    data: {
      labels: ["Product A", "Product B", "Product C", "Product D"],
      datasets: [
        {
          label: "Revenue",
          data: [300, 50, 100, 80],
          backgroundColor: colors.slice(0, 4),
          borderColor: colors.slice(0, 4),
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          titleFont: { size: 16 },
          bodyFont: { size: 14 },
          padding: 10,
          callbacks: {
            label: function (tooltipItem) {
              return tooltipItem.label + ": $" + tooltipItem.raw;
            },
          },
        },
        legend: {
          display: true,
          position: "top",
          labels: { font: { size: 14 }, color: "#333" },
        },
      },
    },
  }
);

// Horizontal Bar Chart
const barChartHorizontal = new Chart(
  document.getElementById("barChartHorizontal").getContext("2d"),
  {
    type: "bar",
    data: {
      labels: ["Q1", "Q2", "Q3", "Q4"],
      datasets: [
        {
          label: "Profit",
          data: [200, 150, 300, 250],
          backgroundColor: colors.slice(0, 4),
          borderColor: colors.slice(0, 4),
          borderWidth: 1,
        },
      ],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          titleFont: { size: 16 },
          bodyFont: { size: 14 },
          padding: 10,
          callbacks: {
            label: function (tooltipItem) {
              return tooltipItem.label + ": $" + tooltipItem.raw;
            },
          },
        },
        legend: {
          display: true,
          position: "top",
          labels: { font: { size: 14 }, color: "#333" },
        },
      },
      scales: {
        x: {
          grid: { color: "rgba(0, 0, 0, 0.1)" },
          ticks: { color: "#333", beginAtZero: true },
        },
        y: { grid: { display: false }, ticks: { color: "#333" } },
      },
    },
  }
);

// Pie Chart
const pieChart = new Chart(
  document.getElementById("pieChart").getContext("2d"),
  {
    type: "pie",
    data: {
      labels: ["Red", "Blue", "Yellow", "Green"],
      datasets: [
        {
          label: "Distribution",
          data: [120, 190, 300, 250],
          backgroundColor: colors.slice(0, 4),
          borderColor: colors.slice(0, 4),
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          titleFont: { size: 16 },
          bodyFont: { size: 14 },
          padding: 10,
          callbacks: {
            label: function (tooltipItem) {
              return tooltipItem.label + ": " + tooltipItem.raw + " units";
            },
          },
        },
        legend: {
          display: true,
          position: "top",
          labels: { font: { size: 14 }, color: "#333" },
        },
      },
    },
  }
);

// Line Chart
const lineChart = new Chart(
  document.getElementById("lineChart").getContext("2d"),
  {
    type: "line",
    data: {
      labels: ["January", "February", "March", "April", "May", "June", "July"],
      datasets: [
        {
          label: "Revenue",
          data: [65, 59, 80, 81, 56, 55, 40],
          borderColor: "#4e73df",
          backgroundColor: "rgba(78, 115, 223, 0.2)",
          fill: true,
          tension: 0.4,
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          titleFont: { size: 16 },
          bodyFont: { size: 14 },
          padding: 10,
          callbacks: {
            label: function (tooltipItem) {
              return tooltipItem.label + ": $" + tooltipItem.raw;
            },
          },
        },
        legend: {
          display: true,
          position: "top",
          labels: { font: { size: 14 }, color: "#333" },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: "#333" } },
        y: {
          grid: { color: "rgba(0, 0, 0, 0.1)" },
          ticks: { color: "#333", beginAtZero: true },
        },
      },
    },
  }
);

// Standard Bar Chart
const barChart = new Chart(
  document.getElementById("barChart").getContext("2d"),
  {
    type: "bar",
    data: {
      labels: ["2019", "2020", "2021", "2022", "2023"],
      datasets: [
        {
          label: "Annual Sales",
          data: [400, 500, 450, 600, 550],
          backgroundColor: colors.slice(0, 5),
          borderColor: colors.slice(0, 5),
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          titleFont: { size: 16 },
          bodyFont: { size: 14 },
          padding: 10,
        },
        legend: {
          display: true,
          position: "top",
          labels: { font: { size: 14 }, color: "#333" },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: "#333" } },
        y: {
          grid: { color: "rgba(0, 0, 0, 0.1)" },
          ticks: { color: "#333", beginAtZero: true },
        },
      },
    },
  }
);

// Get the canvas element
const ctx = document.getElementById("cropChart").getContext("2d");

// Original dataset colors
const cornColor = "rgba(102, 179, 255, 1)";
const wheatColor = "rgba(153, 102, 255, 1)";
const cornColorDim = "rgba(102, 179, 255, 0.3)";
const wheatColorDim = "rgba(153, 102, 255, 0.3)";

// Initial data config
const chartConfig = {
  type: "bar",
  data: {
    labels: ["USA", "China", "Brazil", "EU", "Argentina", "India"],
    datasets: [
      {
        label: "Corn",
        data: [400000, 300000, 100000, 80000, 50000, 40000],
        backgroundColor: cornColor,
        borderColor: cornColor,
        borderWidth: 1,
      },
      {
        label: "Wheat",
        data: [80000, 120000, 20000, 100000, 20000, 90000],
        backgroundColor: wheatColor,
        borderColor: wheatColor,
        borderWidth: 1,
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Metric Tonnes (MT)",
        },
        max: 500000,
        ticks: {
          stepSize: 100000,
        },
      },
      x: {
        title: {
          display: true,
        },
      },
    },
    plugins: {
      legend: {
        position: "bottom",
        onHover: function (e, legendItem, legend) {
          const chart = legend.chart;
          const index = legendItem.datasetIndex;

          chart.data.datasets.forEach((ds, i) => {
            if (i !== index) {
              ds.backgroundColor = i === 0 ? cornColorDim : wheatColorDim;
            }
          });

          chart.update();
        },
        onLeave: function (e, legendItem, legend) {
          // Restore original colors
          chartConfig.data.datasets[0].backgroundColor = cornColor;
          chartConfig.data.datasets[1].backgroundColor = wheatColor;
          legend.chart.update();
        },
      },
    },
  },
};

// Create the chart
new Chart(ctx, chartConfig);

// ================================================ Column, line and pie ====================================
Highcharts.chart("container", {
  title: {
    text: "Sales of petroleum products March, Norway",
  },
  xAxis: {
    categories: ["Jet fuel", "Duty-free diesel", "Petrol", "Diesel", "Gas oil"],
  },
  yAxis: {
    title: {
      text: "Million liters",
    },
  },
  tooltip: {
    valueSuffix: " million liters",
  },
  plotOptions: {
    series: {
      borderRadius: "25%",
    },
  },
  series: [
    {
      type: "column",
      name: "2020",
      data: [59, 83, 65, 228, 184],
    },
    {
      type: "column",
      name: "2021",
      data: [24, 79, 72, 240, 167],
    },
    {
      type: "column",
      name: "2022",
      data: [58, 88, 75, 250, 176],
    },
    {
      type: "line",
      step: "center",
      name: "Average",
      data: [47, 83.33, 70.66, 239.33, 175.66],
      marker: {
        lineWidth: 2,
        lineColor: Highcharts.getOptions().colors[3],
        fillColor: "white",
      },
    },
    {
      type: "pie",
      name: "Total",
      data: [
        {
          name: "2020",
          y: 619,
          color: Highcharts.getOptions().colors[0],
          dataLabels: {
            enabled: true,
            distance: -50,
            format: "{point.name}: {point.y} M",
            style: {
              fontSize: "15px",
            },
          },
        },
        {
          name: "2021",
          y: 586,
          color: Highcharts.getOptions().colors[1],
        },
        {
          name: "2022",
          y: 647,
          color: Highcharts.getOptions().colors[2],
        },
      ],
      center: [75, 65],
      size: 100,
      innerSize: "70%",
      showInLegend: false,
      dataLabels: {
        enabled: false,
      },
    },
  ],
});

//  ================================================== 3D column bar chart =====================================

Highcharts.chart("containers", {
  chart: {
    type: "column",
    options3d: {
      enabled: true,
      alpha: 10,
      beta: 25,
      depth: 70,
    },
    backgroundColor: null,
    style: {
      fontFamily: "Arial, sans-serif",
    },
  },
  title: {
    text: null, // Remove title
  },
  subtitle: {
    text: null,
  },
  legend: {
    enabled: true,
    layout: "horizontal",
    align: "center",
    verticalAlign: "bottom",
  },
  plotOptions: {
    column: {
      depth: 25,
    },
  },
  xAxis: {
    type: "category",
    labels: {
      skew3d: true,
      style: {
        fontSize: "12px",
      },
    },
  },
  yAxis: {
    title: {
      text: "NOK (million)",
    },
  },
  tooltip: {
    valueSuffix: " MNOK",
  },
  credits: {
    enabled: false,
  },
  exporting: {
    enabled: false,
  },
  series: [
    {
      name: "Imports",
      data: [
        ["Belgium", 21956],
        ["China", 114358],
        ["Denmark", 47726],
        ["Falkland Islands", 0],
        ["Germany", 116128],
        ["Netherlands", 48957],
        ["Russia", 3046],
        ["Sweden", 110695],
        ["Turkey", 10399],
        ["United States", 76285],
        ["Unspecified", null],
        ["Vietnam", 10014],
      ],
    },
  ],
});

// ============================================================

Highcharts.setOptions({
  lang: {
    contextButtonTitle: "",
  },
});

Highcharts.chart("container3D", {
  chart: {
    type: "column",
    options3d: {
      enabled: true,
      alpha: 10,
      beta: 25,
      depth: 70,
    },

    credits: {
      enabled: false,
    },
  },
  title: {
    text: "External Trade in Goods by Country, Norway 2023",
  },
  // subtitle: {
  //   text: 'Source: <a href="https://www.ssb.no/en/statbank/table/08804/" target="_blank">SSB</a>',
  //   align: "center",
  // },
  plotOptions: {
    column: {
      depth: 25,
    },
  },
  xAxis: {
    type: "category",
    labels: {
      skew3d: true,
      style: {
        fontSize: "14px",
      },
    },
  },
  yAxis: {
    title: {
      text: null,
    },
    labels: {
      formatter: function () {
        return this.value / 1000 + "K";
      },
    },
  },
  tooltip: {
    valueSuffix: " MNOK",
  },
  series: [
    {
      name: "Total Imports",
      data: [
        ["Belgium", 21956],
        ["China", 114358],
        ["Denmark", 47726],
        ["Falkland Islands", 0],
        ["Germany", 116128],
        ["Netherlands", 48957],
        ["Russia", 3046],
        ["Sweden", 110695],
        ["Turkey", 10399],
        ["United States", 76285],
        ["Unspecified", null],
        ["Vietnam", 10014],
      ],
    },
  ],

  legend: {
    enabled: false,
  },
  // Remove context menu
  exporting: {
    enabled: false,
  },
  // Ensure responsiveness
  responsive: {
    rules: [
      {
        condition: {
          maxWidth: 500,
        },
        chartOptions: {
          xAxis: {
            labels: {
              style: {
                fontSize: "12px",
              },
            },
          },
        },
      },
    ],
  },
});
