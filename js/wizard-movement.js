const walkSpeed = 70;
const napChance = 0.08;
const strollChance = 0.4;
const teleportChance = 0.25;
const popInChance = 0.7;
const leapHeight = 200;
const leapWidth = 260;
const dragDistance = 6;

const flights = {
  hop: updateHop,
  parachute: updateParachute,
  broom: updateBroom,
  leap: updateLeap,
  trip: updateTrip
};

const flightModes = {
  hop: 'hop',
  parachute: 'parachute',
  broom: 'broom',
  leap: 'hop',
  trip: 'broom'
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
    stopRoute();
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

function stopRoute() {
  wizard.flight = null;
  wizard.ledge = null;
  wizard.walkTo = null;
  wizard.nextStop = null;
  wizard.isNapping = false;
}

function startFlight(type, details) {
  const lastLedge = wizard.ledge;
  stopRoute();
  wizard.lastLedge = lastLedge;
  wizard.flight = {
    type,
    startTime: performance.now(),
    startX: wizard.x,
    startY: wizard.y,
    ledge: null,
    speedX: 0,
    speedY: 0,
    ...details
  };
  setWizardMode(flightModes[type]);
}

function startFall() {
  const ledge = getLedgeBelow();
  const height = getSurface(ledge).y - wizard.y;
  startFlight(height < 90 ? 'hop' : 'parachute', { ledge });
}

function startBroomRide() {
  startFlight('broom', {
    duration: limit(-wizard.y / 135, 3.4, 5.6),
    heading: wizard.x < getFarthestX() / 2 ? 1 : -1
  });
  saySomething('Wheee!', 1500);
  showSparkles(getWizardPoint(83, 130), 10, 60);
}

function dropWizard() {
  if (reduceMotion) {
    wizard.y = 0;
    setWizardMode('idle');
    placeWizard();
    return;
  }

  const height = getSurface(getLedgeBelow()).y - wizard.y;
  const isUpperHalf = getWizardCenter().y < window.innerHeight / 2;
  if (isUpperHalf && height > 90 && !isWizardAtWork()) {
    startBroomRide();
  } else {
    startFall();
  }
}

function rest(now, time) {
  wizard.stayUntil = now + time;
  setWizardMode('idle');
}

function landWizard(now) {
  const { type, ledge } = wizard.flight;
  const surface = getSurface(ledge);
  wizard.flight = null;
  wizard.ledge = ledge;
  wizard.x = limit(wizard.x, surface.left, surface.right);
  wizard.y = surface.y;
  wizard.tilt = 0;
  rest(now, randomBetween(1800, 5200));
  showSparkles(getWizardPoint(83, 150), type === 'leap' ? 4 : 9, 50);
}

function hasReachedSurface(flight) {
  return wizard.y >= getSurface(flight.ledge).y;
}

function updateHop(flight, seconds) {
  flight.speedY += 1500 * seconds;
  wizard.y += flight.speedY * seconds;
  return hasReachedSurface(flight);
}

function updateParachute(flight, seconds, now) {
  const time = (now - flight.startTime) / 1000;
  const fallSpeed = time < 0.35 ? 210 : 104;
  flight.speedY += (fallSpeed - flight.speedY) * easeAmount(6, seconds);
  wizard.y += flight.speedY * seconds;
  wizard.x -= Math.cos(time * 2.1) * 30 * seconds;
  wizard.tilt = Math.sin(time * 2.1) * 9 * Math.min(1, time * 1.6);
  return hasReachedSurface(flight);
}

function poseOnBroom(flight, fallSpeed, seconds, now) {
  const noseAngle = Math.atan2(fallSpeed, Math.abs(flight.speedX) + 90) * (180 / Math.PI);
  const targetTilt = limit(noseAngle * Math.sign(flight.speedX), -24, 24);
  wizard.tilt += (targetTilt - wizard.tilt) * easeAmount(7, seconds);

  const side = flight.speedX < 0 ? -1 : 1;
  const broomWidth = side * limit(Math.abs(flight.speedX) / 170, 0.12, 1);
  wizard.direction = side;
  find('#wizardBroom').setAttribute('transform', `translate(83 0) scale(${broomWidth} 1) translate(-83 0)`);
  leaveSparkleTrail(now, getWizardPoint(side === 1 ? -24 : 190, 138), 70);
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
  const swoop = Math.sin(progress * Math.PI * 4) * 36 * (1 - progress);
  wizard.y = Math.min(0, flight.startY * (1 - smoothStep(progress)) + swoop);

  poseOnBroom(flight, (wizard.y - previousY) / Math.max(seconds, 0.001), seconds, now);
  return progress === 1;
}

function smoothStep(progress) {
  return progress * progress * (3 - 2 * progress);
}

function moveAlongFlight(flight, progress, arc) {
  const targetY = getSurface(flight.ledge).y;
  wizard.x = flight.startX + (flight.targetX - flight.startX) * progress;
  wizard.y = Math.min(0, flight.startY + (targetY - flight.startY) * progress - arc);
}

function updateLeap(flight, seconds, now) {
  const progress = Math.min(1, (now - flight.startTime) / 1000 / flight.duration);
  moveAlongFlight(flight, progress, Math.sin(progress * Math.PI) * flight.arc);
  wizard.tilt = Math.cos(progress * Math.PI) * -8 * wizard.direction;
  return progress === 1;
}

function updateTrip(flight, seconds, now) {
  const progress = Math.min(1, (now - flight.startTime) / 1000 / flight.duration);
  const previousX = wizard.x;
  const previousY = wizard.y;
  moveAlongFlight(flight, smoothStep(progress), Math.sin(progress * Math.PI) * flight.arc);

  const time = Math.max(seconds, 0.001);
  flight.speedX = (wizard.x - previousX) / time;
  poseOnBroom(flight, (wizard.y - previousY) / time, seconds, now);
  return progress === 1;
}

function teleportWizard(stop, now) {
  wizard.busyUntil = now + 760;
  rest(now, randomBetween(2600, 5200));
  showSparkles(getWizardPoint(83, 90), 12, 80);
  wizardButton.classList.add('is-teleporting');

  setTimeout(() => {
    wizardButton.classList.remove('is-teleporting');
    if (drag || wizard.flight || (stop.ledge && !canStayOn(stop.ledge))) {
      return;
    }
    wizard.lastLedge = wizard.ledge;
    wizard.ledge = stop.ledge;
    wizard.x = stop.x;
    wizard.y = getSurface(stop.ledge).y;
    placeWizard();
    showSparkles(getWizardPoint(83, 90), 12, 80);
  }, 280);
}

function startTrip(stop, now) {
  wizard.nextStop = null;
  if (stop.ledge && !canGoTo(stop.ledge)) {
    rest(now, 600);
    return;
  }

  const distanceX = stop.x - wizard.x;
  const distanceY = getSurface(stop.ledge).y - wizard.y;
  const distance = Math.hypot(distanceX, distanceY);
  const isClose = Math.abs(distanceX) < leapWidth;
  const details = { ledge: stop.ledge, targetX: stop.x };
  wizard.direction = Math.sign(distanceX) || 1;

  if (isClose && Math.abs(distanceY) < leapHeight) {
    startFlight('leap', { ...details, duration: limit(0.45 + distance / 520, 0.55, 1.1), arc: 34 + distance * 0.18 });
  } else if (isClose && !stop.ledge) {
    startFall();
  } else if (Math.random() < (isWizardAtWork() ? popInChance : teleportChance)) {
    teleportWizard(stop, now);
  } else {
    startFlight('trip', { ...details, duration: limit(distance / 230, 1.6, 4.2), arc: 50 });
  }
}

function goTo(stop, now) {
  const surface = getSurface(wizard.ledge);
  const startX = limit(stop.x, surface.left, surface.right);
  if (Math.abs(startX - wizard.x) > window.innerWidth * 0.45) {
    startTrip(stop, now);
    return;
  }
  wizard.walkTo = startX;
  wizard.nextStop = stop;
}

function startNextActivity(now) {
  const surface = getSurface(wizard.ledge);
  const hasRoomToWalk = surface.right - surface.left > 50;
  const luck = Math.random();
  wizard.isNapping = false;

  if (!wizard.ledge && luck < napChance) {
    wizard.isNapping = true;
    wizard.stayUntil = now + randomBetween(7000, 12000);
  } else if (hasRoomToWalk && luck < napChance + strollChance) {
    wizard.walkTo = pickSpot(wizard.ledge);
  } else {
    goTo(chooseNextStop(), now);
  }
}

function walk(now, seconds) {
  const surface = getSurface(wizard.ledge);
  const distance = limit(wizard.walkTo, surface.left, surface.right) - wizard.x;
  if (Math.abs(distance) > 2) {
    wizard.direction = Math.sign(distance);
    wizard.x += wizard.direction * Math.min(Math.abs(distance), walkSpeed * seconds);
    wizard.tilt = wizard.direction * 4;
    setWizardMode('walk');
    leaveSparkleTrail(now, getWandTip(), 380);
    return;
  }

  wizard.walkTo = null;
  if (wizard.nextStop && wizard.nextStop.ledge !== wizard.ledge) {
    startTrip(wizard.nextStop, now);
  } else {
    wizard.nextStop = null;
    rest(now, randomBetween(2600, 6400));
  }
}

function rideLedge() {
  const surface = getSurface(wizard.ledge);
  if (canStayOn(wizard.ledge)) {
    wizard.x = limit(wizard.x, surface.left, surface.right);
    wizard.y = surface.y;
    return;
  }
  if (surface.y >= 0 && wizard.y > -60) {
    stopRoute();
    wizard.y = 0;
    return;
  }
  startFall();
}

function updateOnSurface(now, seconds) {
  wizard.tilt = 0;
  if (now < wizard.busyUntil) {
    setWizardMode('idle');
  } else if (wizard.walkTo !== null) {
    walk(now, seconds);
  } else if (now < wizard.stayUntil) {
    setWizardMode(wizard.isNapping ? 'sleep' : 'idle');
  } else {
    startNextActivity(now);
  }
}

function updateFlight(now, seconds) {
  const { flight } = wizard;
  if (flight.ledge && !canStayOn(flight.ledge)) {
    startFall();
    return;
  }
  if (flights[flight.type](flight, seconds, now)) {
    landWizard(now);
  }
}

function updateWizard(now, seconds) {
  if (wizardButton.hidden) {
    return;
  }
  if (!drag) {
    if (wizard.ledge) {
      rideLedge();
    }
    if (wizard.flight) {
      updateFlight(now, seconds);
    } else {
      updateOnSurface(now, seconds);
    }
    wizard.x = limit(wizard.x, 0, getFarthestX());
    placeWizard();
  }
  moveWizardParts(now, seconds);
}

function setUpWizardDragging() {
  wizardButton.addEventListener('pointerdown', startDrag);
  wizardButton.addEventListener('pointermove', moveDrag);
  wizardButton.addEventListener('pointerup', endDrag);
  wizardButton.addEventListener('pointercancel', endDrag);
  wizardButton.addEventListener('mousedown', (event) => event.preventDefault());
  wizardButton.addEventListener('dragstart', (event) => event.preventDefault());
}
