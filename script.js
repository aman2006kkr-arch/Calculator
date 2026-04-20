let display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

/* Scientific Functions */

function square() {
  let v = parseFloat(display.value);
  display.value = v * v;
}

function cube() {
  let v = parseFloat(display.value);
  display.value = v * v * v;
}

function power() {
  display.value += "**";
}

function sqrt() {
  let v = parseFloat(display.value);
  display.value = Math.sqrt(v);
}

function reciprocal() {
  let v = parseFloat(display.value);
  display.value = 1 / v;
}

function factorial() {
  let n = parseInt(display.value);
  if (n < 0) {
    display.value = "Error";
    return;
  }
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  display.value = fact;
}