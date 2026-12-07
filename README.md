# Assignment 3 - Chicago Traffic Crashes: Tableau vs. Plot vs. D3
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://shields.io/) [![D3](https://img.shields.io/badge/D3-v7-orange.svg)](https://d3js.org/) [![Plot](https://img.shields.io/badge/Observable_Plot-0.6-green.svg)](https://observablehq.com/plot/) [![Tableau](https://img.shields.io/badge/Tableau-Public-blue.svg)](https://public.tableau.com/)

> Data Visualization. One dataset, Chicago traffic crashes from July 2024 to December 2025 (about 166,000 records), charted three ways: a monthly stacked bar chart by crash type in Tableau, the same chart in Observable Plot using its `binX` transform, and a bar chart of monthly totals built with D3 scales, axes and `d3.rollup`.

**Installation**
---
1. `git clone https://github.com/Cadena310/DataVisualization-Assignment3.git`
2. `cd DataVisualization-Assignment3`
3. `python -m http.server 8080` (or `npx http-server`)
4. Open `http://localhost:8080` in a browser

**Walkthrough**
---
The same chart, crashes per month stacked by crash type, built three times with tools that go from high-level to low-level.

### Part 1 - Tableau
**Goal:** build the stacked bar chart in Tableau and publish it.

**Approach:** I loaded the CSV into Tableau and put `CRASH_DATE` (by month) on Columns, the record count on Rows, and `FIRST_CRASH_TYPE` on Color. I then grouped the less common crash types into **Other**, so the legend has 8 categories. The finished chart is published on [Tableau Public](https://public.tableau.com/views/A3_17718008430830/Sheet3), and the notebook shows it as an attached image:
```js
a3_cadena = FileAttachment("A3_Cadena.png").image()
```

![Tableau chart of Chicago traffic crashes, 2024-2025](files/6a6b99b944cd66ba683b77948725f3fa4ccc119fc76efa9faa023ad4d2c431b79ca3b487939cc3c8f9b112acbf0c5bb76306af3296f8dca45adb8d20bbd32571.png)

*Part 1 - Tableau stacked bar chart of crashes per month by crash type*

### Part 2 - Observable Plot
**Goal:** recreate the stacked monthly chart in Plot, with a legend and readable axes.

**Step 1: load the data.**
```js
Chicago_Crash_data = await d3.csv(".../chicago-traffic-crashes-24-25.csv", d3.autoType)
```

**Step 2: explore the date format.** Before converting anything, I pulled out a single record to see what `CRASH_DATE` looks like and how to slice the year and month out of it.
```js
dataSplice = Chicago_Crash_data
crashDate1 = dataSplice[0]
date = crashDate1.CRASH_DATE        // "2025-12-31T23:52:00.000-0600"
date.slice(0,10)                    // "2025-12-31"
year = date.slice(0,4)              // "2025"
month = date.slice(5,7)             // "12"
```

**Step 3: convert the dates into real `Date` objects.** Plot needs `Date` objects to bin by time. The spread operator copies each row and replaces only `CRASH_DATE`. Then I spot-checked a record and tested on a 1,000-row slice before running all 166K rows.
```js
dateObj = Chicago_Crash_data.map(d => ({...d, CRASH_DATE: new Date(d.CRASH_DATE)}))

obj1Test  = dateObj[1000]
monthObj1 = obj1Test.CRASH_DATE.getMonth() + 1
sliceTest = dateObj.slice(0,1000)
```

**Step 4: plot.** `Plot.binX` with `interval: "month"` groups the crashes by month and counts them. Setting `fill` to the crash type stacks the bars automatically. The ticks are rotated and formatted as "Jul 2024" so the labels don't overlap.
```js
Plot.plot({
  width: 780,              // manually set so the chart lines up with the legend
  color: {legend: true},
  marginBottom: 65,        // room for the rotated x-axis labels
  x: {
    tickRotate: -90,
    // en-US month/year format, e.g. "Jul 2024"
    tickFormat: d => d.toLocaleString("en-US", {month: "short", year: "numeric"})
  },
  label: null,
  marks: [
    Plot.barY(
      dateObj,
      Plot.binX({y: "count"},
                {x: "CRASH_DATE", fill: "FIRST_CRASH_TYPE", interval: "month"})),
    Plot.ruleY([0])
  ]
})
```

![Observable Plot stacked bar chart of crashes by month and type](images/observable-plot.png)

*Part 2 - Observable Plot stacked bar chart of crashes per month by crash type*

### Part 3 - D3
**Goal:** build the chart from scratch in D3 with scales, axes and `<rect>`s. I built the version that shows total crashes per month.

**Step 1: group the data with `d3.rollup`.** This builds a nested `Map` of month ("YYYY-MM") → crash type → count.
```js
crashesMonthType = d3.rollup(
  dateObj,
  v => v.length,
  d => d.CRASH_DATE.getFullYear() + '-' + (d.CRASH_DATE.getMonth() + 1).toString().padStart(2,0),
  d => d.FIRST_CRASH_TYPE
)
```

**Step 2: flatten it into one object per month.** Each object holds a count for each crash type, plus a `Total` (the sum) and the `Date` key.
```js
crashesByMonth = [...crashesMonthType.entries()].map(d => ({
  ...Object.fromEntries([...d[1].entries()]),
  "Total": d3.sum(d[1].values()),
  "Date": d[0]
}))
```

**Step 3: create the scales, axes and bars.** `scaleBand` gives each month an evenly spaced slot, and `scaleLinear` maps the total to a height. Each `<rect>` is placed with these scales, shifted 80px right to leave room for the y-axis.
```js
{
  var width = 800;
  var height = 400;
  var s = d3.create("svg")
    .attr("width", width + 100)
    .attr("height", height + 20);

  var xScale = d3.scaleBand()
    .domain(crashesByMonth.map(d => d.Date))
    .range([0, width])
    .padding(0.1);

  var yScale = d3.scaleLinear()
    .domain([0, d3.max(crashesByMonth, d => d.Total)])
    .range([height, 0]);

  s.append("g")
    .attr("transform", `translate(80,${height})`)
    .call(d3.axisBottom(xScale));

  s.append("g")
    .attr("transform", `translate(80,0)`)
    .call(d3.axisLeft(yScale));

  s.selectAll("rect")
    .data(crashesByMonth)
    .join("rect")
      .attr("x", d => 80 + xScale(d.Date))
      .attr("y", d => yScale(d.Total))
      .attr("width", d => xScale.bandwidth())
      .attr("height", d => height - yScale(d.Total))
      .style("fill", "green");

  return s.node();
}
```

![D3 bar chart of total crashes per month](images/d3-bar-chart.png)

*Part 3 - D3 bar chart of total crashes per month*

**Data**
---
[City of Chicago Traffic Crashes - Crashes](https://data.cityofchicago.org/Transportation/Traffic-Crashes-Crashes/85ca-t3if), filtered to 2024-2025.

**Lessons learned**
---
How much each tool does for you: Tableau handles binning, stacking and the legend with drag-and-drop, and Plot does it with one transform. D3 needs every step written out (grouping, scales, axes and marks), but gives full control over each one.
