let d = document.getElementById("display");
let memory = 0;
let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
let isDarkMode = localStorage.getItem("darkMode") !== "false";
document.addEventListener("DOMContentLoaded", function() {
  updateHistoryDisplay();
  applyTheme();
  setupKeyboardSupport();
});
function add(val){
  d.value += val;
}

function clr(){
  d.value = "";
}

function calc(){
  try{
    let result = eval(d.value);
    let expression = d.value;
    d.value = result;
    addToHistory(expression + " = " + result);
  }catch{
    d.value = "Error";
  }
}

function deleteLast(){
  d.value = d.value.slice(0, -1);
}
function sin(){
  try {
    d.value = Math.sin(parseFloat(d.value));
  } catch {
    d.value = "Error";
  }
}

function cos(){
  try {
    d.value = Math.cos(parseFloat(d.value));
  } catch {
    d.value = "Error";
  }
}

function tan(){
  try {
    d.value = Math.tan(parseFloat(d.value));
  } catch {
    d.value = "Error";
  }
}
function sqrt(){
  try {
    d.value = Math.sqrt(parseFloat(d.value));
  } catch {
    d.value = "Error";
  }
}

function pow(){
  try {
    d.value = Math.pow(parseFloat(d.value), 2);
  } catch {
    d.value = "Error";
  }
}

function logarithm(){
  try {
    d.value = Math.log10(parseFloat(d.value));
  } catch {
    d.value = "Error";
  }
}

function factorial(){
  try {
    let num = parseInt(d.value);
    if (num < 0) {
      d.value = "Error";
      return;
    }
    let result = 1;
    for (let i = 2; i <= num; i++) {
      result *= i;
    }
    d.value = result;
  } catch {
    d.value = "Error";
  }
}

function percentage(){
  try {
    d.value = parseFloat(d.value) / 100;
  } catch {
    d.value = "Error";
  }
}
function memAdd(){
  try {
    memory += parseFloat(d.value) || 0;
    d.value = "";
    updateMemoryDisplay();
  } catch {
    d.value = "Error";
  }
}

function memSub(){
  try {
    memory -= parseFloat(d.value) || 0;
    d.value = "";
    updateMemoryDisplay();
  } catch {
    d.value = "Error";
  }
}

function memRecall(){
  d.value = memory;
}

function memClear(){
  memory = 0;
  updateMemoryDisplay();
}

function updateMemoryDisplay(){
  document.getElementById("memoryValue").textContent = memory;
}
function addToHistory(item){
  history.unshift(item);
  if (history.length > 10) history.pop();
  localStorage.setItem("calcHistory", JSON.stringify(history));
  updateHistoryDisplay();
}

function updateHistoryDisplay(){
  let historyList = document.getElementById("historyList");
  historyList.innerHTML = "";
  history.forEach(item => {
    let div = document.createElement("div");
    div.className = "history-item";
    div.textContent = item;
    div.onclick = function() {
      d.value = item.split(" = ")[1] || item;
    };
    historyList.appendChild(div);
  });
}

function clearHistory(){
  history = [];
  localStorage.setItem("calcHistory", JSON.stringify(history));
  updateHistoryDisplay();
}
function toggleDarkMode(){
  isDarkMode = !isDarkMode;
  localStorage.setItem("darkMode", isDarkMode);
  applyTheme();
}

function applyTheme(){
  if (isDarkMode) {
    document.body.classList.remove("light-mode");
    document.body.classList.add("dark-mode");
    document.querySelector(".theme-toggle").textContent = "☀️";
  } else {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("light-mode");
    document.querySelector(".theme-toggle").textContent = "🌙";
  }
}
function setupKeyboardSupport(){
  document.addEventListener("keydown", function(event){
    const key = event.key;
    if (/[0-9+\-*/().]/.test(key)) {
      add(key);
    } else if (key === "Enter") {
      event.preventDefault();
      calc();
    } else if (key === "Backspace") {
      event.preventDefault();
      deleteLast();
    } else if (key === "Escape") {
      clr();
    }
  });
}
