const owlButton = find('#owl');
const owlToggle = find('#owlToggle');
const owlModes = ['walk', 'sleep', 'held', 'glide', 'fly', 'dive'];
const watchTime = 4000;
const listenTime = 1300;
const farthestTurn = 52;
const thinnestFace = 0.3;
const spinTurn = 270;
const spinTimes = { turn: 1100, hold: 1900, back: 2900 };

const owl = {
  x: 0,
  y: 0,
  mode: 'idle',
  direction: 1,
  tilt: 0,
  flight: null,
  ledge: null,
  lastLedge: null,
  walkTo: null,
  nextStop: null,
  isNapping: false,
  stayUntil: 0,
  busyUntil: 0,
  nextFeather: 0,
  look: { x: 0, y: 0, roll: 0 },
  head: { x: 0, y: 0, roll: 0 },
  sound: { x: 0, y: 0, until: 0 },
  spinStart: -Infinity
};

let speechTimer;

function findOwlPart(name) {
  return owlButton.querySelector(`.${name}`);
}

function setOwlMode(mode) {
  if (owl.mode === mode) {
    return;
  }
  for (const name of owlModes) {
    owlButton.classList.toggle(`is-${name}`, name === mode);
  }
  owl.mode = mode;
}

function placeOwl() {
  owlButton.style.transform = `translate(${owl.x}px, ${owl.y}px)`;
}

function getFarthestX() {
  return Math.max(8, document.documentElement.clientWidth - owlButton.offsetWidth - 8);
}

function getOwlCenter() {
  return {
    x: owl.x + owlButton.offsetWidth / 2,
    y: window.innerHeight + owl.y - owlButton.offsetHeight / 2
  };
}

function getOwlPoint(drawingX, drawingY) {
  const box = findOwlPart('owl-drawing').getBoundingClientRect();
  return {
    x: box.left + (box.width * drawingX) / 170,
    y: box.top + (box.height * drawingY) / 156
  };
}

function isOwlAwake() {
  return !owlButton.hidden && owl.mode !== 'sleep';
}

function isOwlFlying() {
  return !owlButton.hidden && owl.flight !== null;
}

function saySomething(text, time = 1700) {
  const speech = find('#owlSpeech');
  speech.textContent = text;

  const center = getOwlCenter().x;
  const halfWidth = speech.offsetWidth / 2 + 10;
  const pushRight = Math.max(0, halfWidth - center);
  const pushLeft = Math.max(0, center + halfWidth - document.documentElement.clientWidth);
  speech.style.marginLeft = `${pushRight - pushLeft}px`;

  owlButton.classList.add('is-talking');
  clearTimeout(speechTimer);
  speechTimer = setTimeout(stopTalking, time);
}

function stopTalking() {
  owlButton.classList.remove('is-talking');
}

function dropFeather(point, spread) {
  const startX = point.x + randomBetween(-spread, spread);
  const startY = point.y + randomBetween(-spread, spread) * 0.4;
  const side = Math.random() < 0.5 ? -1 : 1;
  const size = randomBetween(0.6, 1);
  const fall = randomBetween(60, 110);

  const feather = document.createElement('span');
  feather.className = 'feather';
  feather.innerHTML = drawFeather();
  document.body.append(feather);

  const steps = [0, 0.3, 0.6, 1].map((progress, index) => {
    const sway = side * (index % 2 === 0 ? -14 : 16);
    const x = startX + sway;
    const y = startY + fall * progress;
    return {
      transform: `translate(${x}px, ${y}px) rotate(${sway * 4}deg) scale(${size})`,
      opacity: progress === 1 ? 0 : 1
    };
  });
  const animation = feather.animate(steps, { duration: randomBetween(1700, 2600), easing: 'ease-in-out' });
  animation.onfinish = () => feather.remove();
}

function showFeathers(point, count, spread) {
  if (reduceMotion) {
    return;
  }
  for (let i = 0; i < count; i++) {
    dropFeather(point, spread);
  }
}

function getLookDirection(now) {
  if (owl.mode === 'sleep') {
    return { x: 0, y: 0, roll: 0 };
  }
  const isListening = now < owl.sound.until;
  const isWatchingMouse = now - pointer.lastMove < watchTime;
  if (!isListening && !isWatchingMouse) {
    const isMoving = owl.mode === 'walk' || owl.flight !== null;
    return { x: isMoving ? owl.direction * 0.6 : Math.sin(now / 1900) * 0.5, y: 0, roll: 0 };
  }

  const target = isListening ? owl.sound : pointer;
  const box = owlButton.getBoundingClientRect();
  const x = limit((target.x - box.left - box.width / 2) / 280, -1, 1);
  const y = limit((target.y - box.top - box.height * 0.3) / 280, -1, 1);
  return { x, y, roll: isListening ? Math.sign(x || 1) * 24 : x * y * 14 };
}

function getSpin(now) {
  const time = now - owl.spinStart;
  if (time < spinTimes.turn) {
    return smoothStep(time / spinTimes.turn) * spinTurn;
  }
  if (time < spinTimes.hold) {
    return spinTurn;
  }
  if (time < spinTimes.back) {
    return (1 - smoothStep((time - spinTimes.hold) / (spinTimes.back - spinTimes.hold))) * spinTurn;
  }
  return 0;
}

function poseOwlHead(now, seconds) {
  const { look, head } = owl;
  const next = getLookDirection(now);
  const hasNewTarget = Math.hypot(next.x - look.x, next.y - look.y) > 0.16 || Math.abs(next.roll - look.roll) > 6;
  if (hasNewTarget) {
    Object.assign(look, next);
  }

  const ease = easeAmount(13, seconds);
  head.x += (look.x - head.x) * ease;
  head.y += (look.y - head.y) * ease;
  head.roll += (look.roll - head.roll) * ease;

  const spin = getSpin(now);
  const angle = ((spin > 0 ? 0 : head.x * farthestTurn) + spin) * (Math.PI / 180);
  const faceX = Math.sin(angle) * 36;
  const faceWidth = Math.max(thinnestFace, Math.cos(angle));
  const isFaceVisible = Math.cos(angle) > 0.02 || spin === spinTurn;
  const level = owl.tilt * -0.8;

  const face = findOwlPart('owl-face');
  face.style.visibility = isFaceVisible ? 'visible' : 'hidden';
  face.setAttribute('transform', `translate(${83 + faceX} ${head.y * 6}) scale(${faceWidth} 1) translate(-83 0)`);
  findOwlPart('owl-head-pose').setAttribute('transform', `rotate(${head.roll + level} 83 74)`);
}

function moveOwlParts(now, seconds) {
  poseOwlHead(now, seconds);
  findOwlPart('owl-tilt').setAttribute('transform', `rotate(${owl.tilt} 83 90)`);
}

function hearSound(event) {
  if (owlButton.contains(event.target)) {
    return;
  }
  const now = performance.now();
  owl.sound = { x: event.clientX, y: event.clientY, until: now + listenTime };
  if (owl.isNapping) {
    owl.isNapping = false;
    owl.stayUntil = now + listenTime * 2;
    saySomething('I heard that');
  }
}

function showOwl(isVisible) {
  owlButton.hidden = !isVisible;
  owlToggle.textContent = isVisible ? 'Hide the pet' : 'Show the pet';
  if (isVisible) {
    owl.x = limit(window.innerWidth * 0.6, 8, getFarthestX());
    owl.y = 0;
    stopRoute();
    owl.busyUntil = performance.now() + 1400;
    setOwlMode('idle');
    placeOwl();
  }
}

function toggleOwl() {
  const isVisible = owlButton.hidden;
  showOwl(isVisible);
  savePreference('owl', isVisible ? 'shown' : 'hidden');
  if (isVisible) {
    showFeathers(getOwlPoint(83, 80), 5, 50);
    saySomething("I'm back!");
  }
}

function setUpOwl() {
  owlButton.innerHTML = `${drawOwl()}<span class="speech" id="owlSpeech"></span>`;
  owlToggle.addEventListener('click', toggleOwl);
  owlButton.addEventListener('click', showNextSkill);
  window.addEventListener('pointerdown', hearSound, { passive: true });
  setUpOwlDragging();
  showOwl(readPreference('owl') !== 'hidden');

  setTimeout(() => {
    if (!owlButton.hidden && owl.mode === 'idle') {
      saySomething('Click me for a trick', 3600);
    }
  }, 1500);
}
