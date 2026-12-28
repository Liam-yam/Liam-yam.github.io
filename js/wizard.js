const wizardButton = find('#wizard');
const wizardToggle = find('#wizardToggle');
const wizardModes = ['walk', 'sleep', 'held', 'hop', 'parachute', 'broom'];
const sparkleColors = ['--lens', '--lens', '--line', '--fill'];

const wizard = {
  x: 0,
  y: 0,
  mode: 'idle',
  direction: 1,
  tilt: 0,
  flight: null,
  lastActive: 0,
  busyUntil: 0,
  wanderTo: 0,
  nextWander: 0,
  nextSparkle: 0
};

let speechTimer;

function setWizardMode(mode) {
  if (wizard.mode === mode) {
    return;
  }
  for (const name of wizardModes) {
    wizardButton.classList.toggle(`is-${name}`, name === mode);
  }
  wizard.mode = mode;
}

function placeWizard() {
  wizardButton.style.transform = `translate(${wizard.x}px, ${wizard.y}px)`;
}

function getFarthestX() {
  return Math.max(8, document.documentElement.clientWidth - wizardButton.offsetWidth - 8);
}

function getWizardCenter() {
  return {
    x: wizard.x + wizardButton.offsetWidth / 2,
    y: window.innerHeight + wizard.y - wizardButton.offsetHeight / 2
  };
}

function getWizardPoint(drawingX, drawingY) {
  const box = find('#wizardDrawing').getBoundingClientRect();
  return {
    x: box.left + (box.width * drawingX) / 170,
    y: box.top + (box.height * drawingY) / 156
  };
}

function isWizardAwake() {
  return !wizardButton.hidden && wizard.mode !== 'sleep';
}

function isWizardFlying() {
  return !wizardButton.hidden && wizard.flight !== null;
}

function saySomething(text, time = 1700) {
  const speech = find('#wizardSpeech');
  speech.textContent = text;

  const center = getWizardCenter().x;
  const halfWidth = speech.offsetWidth / 2 + 10;
  const pushRight = Math.max(0, halfWidth - center);
  const pushLeft = Math.max(0, center + halfWidth - document.documentElement.clientWidth);
  speech.style.marginLeft = `${pushRight - pushLeft}px`;

  wizardButton.classList.add('is-talking');
  clearTimeout(speechTimer);
  speechTimer = setTimeout(stopTalking, time);
}

function stopTalking() {
  wizardButton.classList.remove('is-talking');
}

function createSparkle(point, distance) {
  const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
  const angle = randomBetween(0, Math.PI * 2);
  const reach = distance * randomBetween(0.4, 1.1);
  const size = randomBetween(0.5, 1.3);
  const endX = point.x + Math.cos(angle) * reach;
  const endY = point.y + Math.sin(angle) * reach;

  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle';
  sparkle.style.color = `var(${color})`;
  sparkle.innerHTML = `<svg viewBox="0 0 20 20"><path d="${createStar(10, 10, 10)}" /></svg>`;
  document.body.append(sparkle);

  const steps = [
    { transform: `translate(${point.x}px, ${point.y}px) scale(${size * 0.4})`, opacity: 1 },
    { transform: `translate(${endX}px, ${endY}px) scale(${size}) rotate(140deg)`, opacity: 1, offset: 0.6 },
    { transform: `translate(${endX}px, ${endY + 22}px) scale(0) rotate(220deg)`, opacity: 0 }
  ];
  const animation = sparkle.animate(steps, { duration: randomBetween(700, 1200), easing: 'ease-out' });
  animation.onfinish = () => sparkle.remove();
}

function showSparkles(point, count, distance) {
  if (reduceMotion) {
    return;
  }
  for (let i = 0; i < count; i++) {
    createSparkle(point, distance);
  }
}

function leaveSparkleTrail(now, point, waitTime) {
  if (now > wizard.nextSparkle) {
    wizard.nextSparkle = now + waitTime;
    showSparkles(point, 1, 24);
  }
}

function moveWizardParts() {
  const box = wizardButton.getBoundingClientRect();
  const lookX = limit((pointer.x - box.left - box.width / 2) / 260, -1, 1);
  const lookY = limit((pointer.y - box.top - box.height * 0.6) / 260, -1, 1);
  const awake = wizard.mode === 'sleep' ? 0 : 1;
  const tiltCenterY = wizard.mode === 'parachute' ? -60 : 130;

  find('#wizardFace').setAttribute('transform', `translate(${lookX * 6 * awake} ${lookY * 3 * awake})`);
  find('#wizardHat').setAttribute('transform', `rotate(${lookX * 2.6 * awake} 83 78)`);
  find('#owlPupils').setAttribute('transform', `translate(${lookX * 2.6} ${lookY * 2.4})`);
  find('#wizardTilt').setAttribute('transform', `rotate(${wizard.tilt} 83 ${tiltCenterY})`);
}

function showWizard(isVisible) {
  wizardButton.hidden = !isVisible;
  wizardToggle.textContent = isVisible ? 'Hide the pet' : 'Show the pet';
  if (isVisible) {
    wizard.x = limit(window.innerWidth * 0.6, 8, getFarthestX());
    wizard.y = 0;
    wizard.flight = null;
    wizard.lastActive = performance.now();
    wizard.busyUntil = wizard.lastActive + 1400;
    setWizardMode('idle');
    placeWizard();
  }
}

function toggleWizard() {
  const isVisible = wizardButton.hidden;
  showWizard(isVisible);
  savePreference('wizard', isVisible ? 'shown' : 'hidden');
  if (isVisible) {
    showSparkles(getWizardPoint(83, 80), 14, 90);
    saySomething("I'm back!");
  }
}

function setUpWizard() {
  wizardButton.innerHTML = drawWizard();
  wizardToggle.addEventListener('click', toggleWizard);
  wizardButton.addEventListener('click', castNextSpell);
  setUpWizardDragging();
  showWizard(readPreference('wizard') !== 'hidden');

  setTimeout(() => {
    if (!wizardButton.hidden && wizard.mode === 'idle') {
      saySomething('Click me for magic', 3600);
    }
  }, 1500);
}
