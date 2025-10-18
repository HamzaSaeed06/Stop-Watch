var display = document.getElementById("display");
var start = document.getElementById("start");
var reset = document.getElementById("reset");
var lap = document.getElementById("lap")
var lapContent = document.getElementById("lap-content");
var lapContent = document.getElementById("lap-content");

var hours = document.getElementById("h");
var minutes = document.getElementById("m");
var seconds = document.getElementById("s");
var milliseconds = document.getElementById("ms");

var hou = 0;
var min = 0;
var sec = 0;
var milli = 0;
console.log(typeof milliseconds.textContent);
var timer = null;

function showTime() {
  var h = hou;
  var m = min;
  var s = sec;
  var ms = milli;

  if (ms < 10) {
    ms = "0" + ms;
  }
  if (s < 10) {
    s = "0" + s;
  }
  if (m < 10) {
    m = "0" + m;
  }
  if (h < 10) {
    h = "0" + h;
  }

  // display.textContent = h + " : " + m + " : " + s + " : " + ms;
  milliseconds.textContent = ms;
  seconds.textContent = s;
  minutes.textContent = m;
  hours.textContent = h;
}

function startTimer() {
  if (start.textContent === "Start") {
    start.textContent = "Pause";

    if (timer !== null) {
      return;
    }
    lap.style.opacity = "10";
    lap.style.pointerEvents = "all";
    lap.style.cursor = "pointer";
    start.style.background = "#d2982c";
    start.style.outlineColor = "#d2982c";
    timer = setInterval(function () {
      milli++;

      if (milli == 99) {
        milli = 0;
        sec++;
      }
      if (sec === 60) {
        sec = 0;
        min++;
      }
      if (min === 60) {
        min = 0;
        hou++;
      }
      showTime();
    }, 10);
  } else {
    start.textContent = "Start";
    clearInterval(timer);
    timer = null;
    lap.style.opacity = "";
    lap.style.pointerEvents = "";
    lap.style.userSelect = "";
    lap.style.cursor = "";
    start.style.background = "";
    start.style.outlineColor = "";
  }
}

function resetTiner() {
  clearInterval(timer);
  timer = null;
  start.textContent = "Start";
  start.style.background = "";
  start.style.outlineColor = "";
  milli = 0;
  sec = 0;
  min = 0;
  hou = 0;

  lapContent.textContent = " ";
  showTime();
}

var serialNum = 1;
function loap() {

    if(start.textContent !== "Start"){
  // create lap body
  var lapBody = document.createElement("div");
  lapBody.className = "lap-body text-light d-flex align-items-center justify-content-between lap-text px-2 me-2";
  lapContent.appendChild(lapBody);

  // create text element
  var serial = document.createElement("p");
  serial.className = "m-0";
  lapBody.appendChild(serial);
  var lapText = document.createElement("p");
  lapText.className = "m-0"
  lapBody.appendChild(lapText);

  if(serialNum < 10){
    serial.textContent = "0" + serialNum++;
}else{
  serial.textContent = serialNum++;
}

  lapText.textContent = hours.textContent + " : " + minutes.textContent + " : " + seconds.textContent + " : " +  milliseconds.textContent;
}
}