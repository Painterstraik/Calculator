let display = document.getElementById('display');
let historyDiv = document.getElementById('history');
let themeIcon = document.getElementById('themeToggle');
let history = [];

function appendToDisplay(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function calculate() {
  try {
    const result = eval(display.value);
    const expression = `${display.value} = ${result}`;
    history.unshift(expression);
    if (history.length > 5) history.pop();
    updateHistory();
    display.value = result;
  } catch (e) {
    display.value = 'Fehler';
  }
}

function updateHistory() {
  historyDiv.innerHTML = '';
  history.forEach(entry => {
    const p = document.createElement('p');
    p.textContent = entry;
    p.onclick = () => {
      const [_, result] = entry.split('=');
      display.value = result.trim();
    };
    historyDiv.appendChild(p);
  });
}

// Tastatursteuerung
document.addEventListener('keydown', function (e) {
  const key = e.key;
  if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
    appendToDisplay(key);
  } else if (key === 'Enter') {
    calculate();
  } else if (key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (key === 'Escape') {
    clearDisplay();
  }
});

// Toggle Theme mit Icon
themeIcon.addEventListener('click', function () {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  themeIcon.textContent = isLight ? 'light_mode' : 'dark_mode';
});


