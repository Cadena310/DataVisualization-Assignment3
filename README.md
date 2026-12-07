# Assignment 3 - Chicago Traffic Crashes: Tableau vs. Plot vs. D3
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://shields.io/) [![D3](https://img.shields.io/badge/D3-v7-orange.svg)](https://d3js.org/) [![Plot](https://img.shields.io/badge/Observable_Plot-0.6-green.svg)](https://observablehq.com/plot/) [![Tableau](https://img.shields.io/badge/Tableau-Public-blue.svg)](https://public.tableau.com/)

> Data Visualization. One dataset, Chicago traffic crashes from July 2024 to December 2025 (about 166,000 records), charted three ways: a monthly stacked bar chart by crash type in Tableau, the same chart in Observable Plot using its `binX` transform, and a bar chart of monthly totals built with D3 scales, axes and `d3.rollup`.

![Tableau chart of Chicago traffic crashes, 2024-2025](files/6a6b99b944cd66ba683b77948725f3fa4ccc119fc76efa9faa023ad4d2c431b79ca3b487939cc3c8f9b112acbf0c5bb76306af3296f8dca45adb8d20bbd32571.png)

![Observable Plot stacked bar chart of crashes by month and type](images/observable-plot.png)

![D3 bar chart of total crashes per month](images/d3-bar-chart.png)

**Installation**
---
1. `git clone https://github.com/Cadena310/DataVisualization-Assignment3.git`
2. `cd DataVisualization-Assignment3`
3. `python -m http.server 8080` (or `npx http-server`)
4. Open `http://localhost:8080` in a browser

**Usage example**
---
```js
// Monthly crash counts, stacked by first crash type
Plot.plot({
  color: {legend: true},
  x: {tickRotate: -90, tickFormat: d => d.toLocaleString("en-US", {month: "short", year: "numeric"})},
  marks: [
    Plot.barY(dateObj, Plot.binX({y: "count"},
      {x: "CRASH_DATE", fill: "FIRST_CRASH_TYPE", interval: "month"})),
    Plot.ruleY([0])
  ]
})
```

**Data**
---
[City of Chicago Traffic Crashes - Crashes](https://data.cityofchicago.org/Transportation/Traffic-Crashes-Crashes/85ca-t3if), filtered to 2024-2025.

**Lessons learned**
---
Comparing a GUI tool, a high-level grammar (Plot) and a low-level library (D3) on the same chart, and grouping time-series data by month with `d3.rollup`.
