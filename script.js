function appendValue(val) {
  document.getElementById('display').value += val;
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

function deleteLast() {
  const display = document.getElementById('display');
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const display = document.getElementById('display');
    display.value = eval(display.value.replace('%', '/100'));
  } catch {
    alert("Invalid Expression");
  }
}
