function _1(htl){return(
htl.html`<style>
#info.box {
  display: flex;
  justify-content: space-between;
  font-family: Arial;
}
  
#left .name {
  color: green;
}
#right {
  text-align: right;
}
#right .course-title,
       .date  {
  color: Red;
  font-style: italic;
  font-weight: normal;
}

#middle .assign {
  align-content:end;
  border: 5px solid yellow
}
</style>

<div id="info"
  <div class="box">
    <div id="left"> <!-- My info -->
      <h3 class="name">Alexander Cadena</h3>
    </div>
    <div id="middle">
      <h1 class="assign">Assignment 3</h1>
    </div>
    <div id="right">  <!-- Class Info -->
      <h3 class="course-title">Data Visualization</h4>
      <h4 class="date">2026-02-09</h4>
    </div>
  </div>
</div>`
)}

function _2(htl){return(
htl.html`<h1>1.Tableau (25 points)</h1>`
)}

function _3(md){return(
md`## A3 published by Alexander Cadena
https://public.tableau.com/views/A3_17718008430830/Sheet3?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link`
)}

function _a3_cadena(FileAttachment){return(
FileAttachment("A3_Cadena.png").image()
)}

function _5(htl){return(
htl.html`<h1>2. Observable Plot (30 pts)</h1>`
)}

async function _Chicago_Crash_data(d3){return(
await d3.csv("https://raw.githubusercontent.com/dakoop/niu-cs627-2026sp/refs/heads/main/a3/chicago-traffic-crashes-24-25.csv", d3.autoType)
)}

function _dataSplice(Chicago_Crash_data){return(
Chicago_Crash_data
)}

function _crashDate1(dataSplice){return(
dataSplice[0]
)}

function _date(crashDate1){return(
crashDate1.CRASH_DATE
)}

function _10(date){return(
date.slice(0,10)
)}

function _year(date){return(
date.slice(0,4)
)}

function _month(date){return(
date.slice(5,7)
)}

function _dateObj(Chicago_Crash_data){return(
Chicago_Crash_data.map(d => ({...d, CRASH_DATE: new Date(d.CRASH_DATE)}))
)}

function _obj1Test(dateObj){return(
dateObj[1000]
)}

function _monthObj1(obj1Test){return(
obj1Test.CRASH_DATE.getMonth() + 1
)}

function _sliceTest(dateObj){return(
dateObj.slice(0,1000)
)}

function _17(Plot,dateObj){return(
Plot.plot({
  width:780, // Manually manipulated the width of the Plot are to align with legend
  color: {legend: true}, // Making the legend
  marginBottom: 65, // Ajusting the margin from the bottom to help read the x axis labels
  x: {tickRotate: -90, // Rotates the x axis vertically
      
      /* en-US changes the date object into US English formatt; 
      formatting for the month: "numeric" = 1; "2-digit" = 01;  "long" = January; 
                                "short" = Jan; "narrow" = J            
      formatting for the year: "numeric" = 2024; "2-digit" = 24*/
      tickFormat: d => d.toLocaleString("en-US", {month:"short", year:"numeric"})},
      label:null  // Displays no x axis title label
  ,
  marks: [
    Plot.barY(
      dateObj,
      Plot.binX({ y: "count"}, 
                { x: "CRASH_DATE", fill: "FIRST_CRASH_TYPE", interval:"month"})),
      Plot.ruleY([0])
  ]
})
)}

function _18(htl){return(
htl.html`<h1>3. D3</h1>`
)}

function _crashesMonthType(d3,dateObj){return(
d3.rollup(dateObj, v => v.length, d => (d.CRASH_DATE.getFullYear() + '-' + (d.CRASH_DATE.getMonth() + 1).toString().padStart(2,0)), d => d.FIRST_CRASH_TYPE)
)}

function _crashesByMonth(crashesMonthType,d3){return(
[...crashesMonthType.entries()].map(d => ({...Object.fromEntries([...d[1].entries()]), "Total": d3.sum(d[1].values()), "Date": d[0]}))
)}

function _21(d3,crashesByMonth)
{
  var width = 800;
  var height = 400;
  var s = d3.create("svg")
    .attr("width", width + 100)
    .attr("height", height +20);
  
  var xScale = d3.scaleBand()
    .domain(crashesByMonth.map(d => d.Date))
    .range([0, width])
    .padding(0.1);
  
  var yScale = d3.scaleLinear()
    .domain([0, d3.max(crashesByMonth, d => d.Total)])
    .range([height,0]);
  
  const xAxis = d3.axisBottom(xScale);
  s.append("g")
    .attr("transform", `translate(80,${height})`)
    .call(xAxis);

  const yAxis = d3.axisLeft(yScale);
  s.append("g")
    .attr("transform", `translate(80,0)`)
    .call(yAxis);
  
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


export default function define(runtime, observer) {
  const main = runtime.module();
  function toString() { return this.url; }
  const fileAttachments = new Map([
    ["A3_Cadena.png", {url: new URL("./files/6a6b99b944cd66ba683b77948725f3fa4ccc119fc76efa9faa023ad4d2c431b79ca3b487939cc3c8f9b112acbf0c5bb76306af3296f8dca45adb8d20bbd32571.png", import.meta.url), mimeType: "image/png", toString}]
  ]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));
  main.variable(observer()).define(["htl"], _1);
  main.variable(observer()).define(["htl"], _2);
  main.variable(observer()).define(["md"], _3);
  main.variable(observer("a3_cadena")).define("a3_cadena", ["FileAttachment"], _a3_cadena);
  main.variable(observer()).define(["htl"], _5);
  main.variable(observer("Chicago_Crash_data")).define("Chicago_Crash_data", ["d3"], _Chicago_Crash_data);
  main.variable(observer("dataSplice")).define("dataSplice", ["Chicago_Crash_data"], _dataSplice);
  main.variable(observer("crashDate1")).define("crashDate1", ["dataSplice"], _crashDate1);
  main.variable(observer("date")).define("date", ["crashDate1"], _date);
  main.variable(observer()).define(["date"], _10);
  main.variable(observer("year")).define("year", ["date"], _year);
  main.variable(observer("month")).define("month", ["date"], _month);
  main.variable(observer("dateObj")).define("dateObj", ["Chicago_Crash_data"], _dateObj);
  main.variable(observer("obj1Test")).define("obj1Test", ["dateObj"], _obj1Test);
  main.variable(observer("monthObj1")).define("monthObj1", ["obj1Test"], _monthObj1);
  main.variable(observer("sliceTest")).define("sliceTest", ["dateObj"], _sliceTest);
  main.variable(observer()).define(["Plot","dateObj"], _17);
  main.variable(observer()).define(["htl"], _18);
  main.variable(observer("crashesMonthType")).define("crashesMonthType", ["d3","dateObj"], _crashesMonthType);
  main.variable(observer("crashesByMonth")).define("crashesByMonth", ["crashesMonthType","d3"], _crashesByMonth);
  main.variable(observer()).define(["d3","crashesByMonth"], _21);
  return main;
}
