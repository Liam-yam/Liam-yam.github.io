const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const pointer = {
  x: window.innerWidth * 0.6,
  y: window.innerHeight * 0.5,
  lastMove: -10000
};

function find(selector) {
  return document.querySelector(selector);
}

function limit(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function easeAmount(speed, seconds) {
  return 1 - Math.exp(-speed * seconds);
}

function fillList(selector, items, createHtml) {
  let html = '';
  for (const [index, item] of items.entries()) {
    html += createHtml(item, index);
  }
  find(selector).innerHTML = html;
}

function replayClass(element, className) {
  element.classList.remove(className);
  element.getBoundingClientRect();
  element.classList.add(className);
}

function savePreference(name, value) {
  try {
    localStorage.setItem(name, value);
  } catch {
    return;
  }
}

function readPreference(name) {
  try {
    return localStorage.getItem(name);
  } catch {
    return null;
  }
}

function followPointer() {
  window.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.lastMove = performance.now();
  }, { passive: true });
}
