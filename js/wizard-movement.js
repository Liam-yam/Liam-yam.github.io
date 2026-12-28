const wanderAfter = 5000;
const sleepAfter = 16000;
const dragDistance = 6;

const flights = {
  hop: updateHop,
  parachute: updateParachute,
  broom: updateBroom
};

let drag = null;
let draggedLast = false;

function wasDragged() {
  const result = draggedLast;
  draggedLast = false;
  return result;
}

function startDrag(event) {
  draggedLast = false;
  drag = {
    startX: event.clientX,
    startY: event.clientY,
    gapX: event.clientX - wizard.x,
    gapY: event.clientY - wizard.y,
    startTime: performance.now(),
    hasMoved: false
  };
  wizardButton.setPointerCapture(event.pointerId);
}

function moveDrag(event) {
  if (!drag) {
    return;
  }
  const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
  if (!drag.hasMoved && distance < dragDistance) {
    return;
  }
  if (!drag.hasMoved) {
    drag.hasMoved = true;
    wizard.flight = null;
    wizard.tilt = 0;
    stopTalking();
    setWizardMode('held');
  }
  wizard.x = limit(event.clientX - drag.gapX, 0, getFarthestX());
  wizard.y = Math.min(0, event.clientY - drag.gapY);
  placeWizard();
}

function endDrag(event) {
  if (!drag) {
    return;
  }
  if (event.type === 'pointerup') {
    moveDrag(event);
  }
  if (drag.hasMoved) {
    draggedLast = true;
    dropWizard();
  } else if (wizard.flight) {
    wizard.flight.startTime += performance.now() - drag.startTime;
  }
  drag = null;
}

function chooseFlight() {
  const isNearGround = wizard.y > -44;
  const isUpperHalf = getWizardCenter().y < window.innerHeight / 2;
  if (isNearGround) {
    return 'hop';
  }
  return isUpperHalf ? 'broom' : 'parachute';
}

function dropWizard() {
  if (reduceMotion) {
    wizard.y = 0;
    setWizardMode('idle');
    placeWizard();
    return;
  }

  const type = chooseFlight();
  wizard.flight = {
    type,
    startTime: performance.now(),
    startY: wizard.y,
    duration: limit(-wizard.y / 135, 3.4, 5.6),
    speedX: 0,
    speedY: 0,
    heading: wizard.x < getFarthestX() / 2 ? 1 : -1
  };
  setWizardMode(type);

  if (type === 'broom') {
    saySomething('Wheee!', 1500);
    showSparkles(getWizardPoint(83, 130), 10, 60);
  }
}

function landWizard(now) {
  wizard.y = 0;
  wizard.tilt = 0;
  wizard.flight = null;
  wizard.lastActive = now;
  wizard.busyUntil = now + 700;
  setWizardMode('idle');
  showSparkles(getWizardPoint(83, 150), 9, 50);
}

function updateHop(flight, seconds) {
  flight.speedY += 1500 * seconds;
  wizard.y += flight.speedY * seconds;
  return wizard.y >= 0;
}

function updateParachute(flight, seconds, now) {
  const time = (now - flight.startTime) / 1000;
  const fallSpeed = time < 0.35 ? 210 : 104;
  flight.speedY += (fallSpeed - flight.speedY) * easeAmount(6, seconds);
  wizard.y += flight.speedY * seconds;
  wizard.x -= Math.cos(time * 2.1) * 30 * seconds;
  wizard.tilt = Math.sin(time * 2.1) * 9 * Math.min(1, time * 1.6);
  return wizard.y >= 0;
}

function updateBroom(flight, seconds, now) {
  const progress = Math.min(1, (now - flight.startTime) / 1000 / flight.duration);
  const edge = wizardButton.offsetWidth * 0.3;
  if (wizard.x > getFarthestX() - edge) {
    flight.heading = -1;
  }
  if (wizard.x < edge) {
    flight.heading = 1;
  }

  const topSpeed = Math.min(430, window.innerWidth * 0.46);
  const speed = progress > 0.82 ? topSpeed * 0.35 : topSpeed;
  flight.speedX += (flight.heading * speed - flight.speedX) * easeAmount(3.4, seconds);
  wizard.x += flight.speedX * seconds;

  const previousY = wizard.y;
  const smoothProgress = progress * progress * (3 - 2 * progress);
  const swoop = Math.sin(progress * Math.PI * 4) * 36 * (1 - progress);
  wizard.y = Math.min(0, flight.startY * (1 - smoothProgress) + swoop);

  const fallSpeed = (wizard.y - previousY) / Math.max(seconds, 0.001);
  const noseAngle = Math.atan2(fallSpeed, Math.abs(flight.speedX) + 90) * (180 / Math.PI);
  const targetTilt = limit(noseAngle * Math.sign(flight.speedX), -24, 24);
  wizard.tilt += (targetTilt - wizard.tilt) * easeAmount(7, seconds);

  const side = flight.speedX < 0 ? -1 : 1;
  const broomWidth = side * limit(Math.abs(flight.speedX) / 170, 0.12, 1);
  find('#wizardBroom').setAttribute('transform', `translate(83 0) scale(${broomWidth} 1) translate(-83 0)`);
  leaveSparkleTrail(now, getWizardPoint(side === 1 ? -24 : 190, 138), 70);

  return progress === 1;
}

function getSpotNearPointer() {
  const width = wizardButton.offsetWidth;
  const side = getWizardCenter().x < pointer.x ? -1 : 1;
  return pointer.x - width / 2 + side * width * 0.9;
}

function getWanderSpot(now) {
  if (now > wizard.nextWander) {
    wizard.wanderTo = randomBetween(8, getFarthestX());
    wizard.nextWander = now + randomBetween(3200, 5800);
  }
  return wizard.wanderTo;
}

function teleportWizard(targetX, now) {
  wizard.busyUntil = now + 760;
  setWizardMode('idle');
  showSparkles(getWizardPoint(83, 90), 12, 80);
  wizardButton.classList.add('is-teleporting');

  setTimeout(() => {
    wizardButton.classList.remove('is-teleporting');
    if (drag || wizard.flight) {
      return;
    }
    wizard.x = targetX;
    placeWizard();
    showSparkles(getWizardPoint(83, 90), 12, 80);
  }, 280);
}

function walkTo(targetX, maxSpeed, now, seconds) {
  const distance = targetX - wizard.x;
  const step = Math.min(Math.abs(distance), maxSpeed * seconds);
  wizard.direction = Math.sign(distance);
  wizard.x += wizard.direction * step;
  wizard.tilt = wizard.direction * 4;
  setWizardMode('walk');
  leaveSparkleTrail(now, getWandTip(), 380);
}

function updateOnGround(now, seconds) {
  const quietTime = now - wizard.lastActive;
  wizard.tilt = 0;

  if (now < wizard.busyUntil) {
    setWizardMode('idle');
    return;
  }
  if (quietTime > sleepAfter) {
    setWizardMode('sleep');
    return;
  }

  const isWandering = quietTime > wanderAfter;
  const spot = isWandering ? getWanderSpot(now) : getSpotNearPointer();
  const targetX = limit(spot, 8, getFarthestX());
  const distance = Math.abs(targetX - wizard.x);
  const isFarAway = distance > window.innerWidth * 0.36;
  const pointerIsResting = quietTime > 600;
  const stopDistance = wizard.mode === 'walk' ? 3 : wizardButton.offsetWidth * 0.35;

  if (isFarAway && pointerIsResting && !isWandering) {
    teleportWizard(targetX, now);
  } else if (distance > stopDistance) {
    const speed = isWandering ? 74 : Math.min(250, 90 + distance * 0.6);
    walkTo(targetX, speed, now, seconds);
  } else {
    setWizardMode('idle');
  }
}

function updateWizard(now, seconds) {
  if (wizardButton.hidden) {
    return;
  }
  if (!drag) {
    if (wizard.flight) {
      const updateFlight = flights[wizard.flight.type];
      const hasLanded = updateFlight(wizard.flight, seconds, now);
      if (hasLanded) {
        landWizard(now);
      }
    } else {
      updateOnGround(now, seconds);
    }
    wizard.x = limit(wizard.x, 0, getFarthestX());
    placeWizard();
  }
  moveWizardParts();
}

function keepWizardAwake() {
  wizard.lastActive = performance.now();
}

function setUpWizardDragging() {
  wizardButton.addEventListener('pointerdown', startDrag);
  wizardButton.addEventListener('pointermove', moveDrag);
  wizardButton.addEventListener('pointerup', endDrag);
  wizardButton.addEventListener('pointercancel', endDrag);
  wizardButton.addEventListener('mousedown', (event) => event.preventDefault());
  wizardButton.addEventListener('dragstart', (event) => event.preventDefault());
  window.addEventListener('pointermove', keepWizardAwake, { passive: true });
  window.addEventListener('scroll', keepWizardAwake, { passive: true });
}
