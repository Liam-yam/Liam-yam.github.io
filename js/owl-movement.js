const walkSpeed = 52;
const napChance = { day: 0.16, night: 0.03 };
const strollChance = 0.4;
const swoopChance = 0.35;
const swoopHeight = 110;
const hoverEnd = 0.6;
const leapHeight = 200;
const leapWidth = 260;
const dragDistance = 6;

const flights = {
  hop: updateHop,
  glide: updateGlide,
  patrol: updatePatrol,
  leap: updateLeap,
  trip: updateTrip,
  swoop: updateSwoop
};

const flightModes = {
  hop: 'glide',
  glide: 'glide',
  patrol: 'fly',
  leap: 'fly',
  trip: 'fly',
  swoop: 'fly'
};

let drag = null;
let draggedLast = false;

function isDragging() {
  return drag !== null;
}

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
    gapX: event.clientX - owl.x,
    gapY: event.clientY - owl.y,
    startTime: performance.now(),
    hasMoved: false
  };
  owlButton.setPointerCapture(event.pointerId);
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
    owl.tilt = 0;
    stopTalking();
    setOwlMode('held');
  }
  owl.x = limit(event.clientX - drag.gapX, 0, getFarthestX());
  owl.y = Math.min(0, event.clientY - drag.gapY);
  placeOwl();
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
    dropOwl();
  } else if (owl.flight) {
    owl.flight.startTime += performance.now() - drag.startTime;
  }
  drag = null;
}

function stopRoute() {
  owl.flight = null;
  owl.ledge = null;
  owl.walkTo = null;
  owl.nextStop = null;
  owl.isNapping = false;
}

function startFlight(type, details) {
  const lastLedge = owl.ledge;
  stopRoute();
  owl.lastLedge = lastLedge;
  owl.flight = {
    type,
    startTime: performance.now(),
    startX: owl.x,
    startY: owl.y,
    ledge: null,
    speedX: 0,
    speedY: 0,
    ...details
  };
  setOwlMode(flightModes[type]);
}

function startFall() {
  const ledge = getLedgeBelow();
  const height = getSurface(ledge).y - owl.y;
  startFlight(height < 90 ? 'hop' : 'glide', { ledge });
}

function startPatrol() {
  startFlight('patrol', {
    duration: limit(-owl.y / 135, 3.4, 5.6),
    heading: owl.x < getFarthestX() / 2 ? 1 : -1
  });
  saySomething('Shhh, silent flight', 2000);
}

function dropOwl() {
  if (reduceMotion) {
    owl.y = 0;
    setOwlMode('idle');
    placeOwl();
    return;
  }

  const height = getSurface(getLedgeBelow()).y - owl.y;
  const isUpperHalf = getOwlCenter().y < window.innerHeight / 2;
  if (isUpperHalf && height > 90 && !isOwlAtWork()) {
    startPatrol();
  } else {
    startFall();
  }
}

function rest(now, time) {
  owl.stayUntil = now + time;
  setOwlMode('idle');
}

function landOwl(now) {
  const { type, ledge, onLand } = owl.flight;
  const surface = getSurface(ledge);
  owl.flight = null;
  owl.ledge = ledge;
  owl.x = limit(owl.x, surface.left, surface.right);
  owl.y = surface.y;
  owl.tilt = 0;
  rest(now, randomBetween(1800, 5200));
  if (type !== 'leap') {
    showFeathers(getOwlPoint(83, 110), 2, 40);
  }
  if (onLand) {
    onLand();
  }
}

function hasReachedSurface(flight) {
  return owl.y >= getSurface(flight.ledge).y;
}

function updateHop(flight, seconds) {
  flight.speedY += 1500 * seconds;
  owl.y += flight.speedY * seconds;
  return hasReachedSurface(flight);
}

function updateGlide(flight, seconds, now) {
  const time = (now - flight.startTime) / 1000;
  const fallSpeed = time < 0.3 ? 200 : 112;
  flight.speedY += (fallSpeed - flight.speedY) * easeAmount(6, seconds);
  owl.y += flight.speedY * seconds;
  owl.x += Math.cos(time * 1.6) * 64 * owl.direction * seconds;
  owl.tilt = Math.cos(time * 1.6) * 12 * owl.direction * Math.min(1, time * 1.6);
  return hasReachedSurface(flight);
}

function poseInFlight(flight, fallSpeed, seconds, now) {
  const noseAngle = Math.atan2(fallSpeed + 60, Math.abs(flight.speedX) + 90) * (180 / Math.PI);
  const targetTilt = limit(noseAngle * Math.sign(flight.speedX), -22, 22);
  owl.tilt += (targetTilt - owl.tilt) * easeAmount(5, seconds);
  owl.direction = flight.speedX < 0 ? -1 : 1;
  if (now > owl.nextFeather) {
    owl.nextFeather = now + randomBetween(1500, 2800);
    showFeathers(getOwlPoint(83, 120), 1, 20);
  }
}

function updatePatrol(flight, seconds, now) {
  const progress = Math.min(1, (now - flight.startTime) / 1000 / flight.duration);
  const edge = owlButton.offsetWidth * 0.3;
  if (owl.x > getFarthestX() - edge) {
    flight.heading = -1;
  }
  if (owl.x < edge) {
    flight.heading = 1;
  }

  const topSpeed = Math.min(430, window.innerWidth * 0.46);
  const speed = progress > 0.82 ? topSpeed * 0.35 : topSpeed;
  flight.speedX += (flight.heading * speed - flight.speedX) * easeAmount(3.4, seconds);
  owl.x += flight.speedX * seconds;

  const previousY = owl.y;
  const swoop = Math.sin(progress * Math.PI * 4) * 36 * (1 - progress);
  owl.y = Math.min(0, flight.startY * (1 - smoothStep(progress)) + swoop);

  poseInFlight(flight, (owl.y - previousY) / Math.max(seconds, 0.001), seconds, now);
  return progress === 1;
}

function smoothStep(progress) {
  return progress * progress * (3 - 2 * progress);
}

function moveAlongFlight(flight, progress, arc) {
  const targetY = getSurface(flight.ledge).y;
  owl.x = flight.startX + (flight.targetX - flight.startX) * progress;
  owl.y = Math.min(0, flight.startY + (targetY - flight.startY) * progress - arc);
}

function updateLeap(flight, seconds, now) {
  const progress = Math.min(1, (now - flight.startTime) / 1000 / flight.duration);
  moveAlongFlight(flight, progress, Math.sin(progress * Math.PI) * flight.arc);
  owl.tilt = Math.cos(progress * Math.PI) * -8 * owl.direction;
  return progress === 1;
}

function updateTrip(flight, seconds, now) {
  const progress = Math.min(1, (now - flight.startTime) / 1000 / flight.duration);
  const previousX = owl.x;
  const previousY = owl.y;
  moveAlongFlight(flight, smoothStep(progress), Math.sin(progress * Math.PI) * flight.arc);

  const time = Math.max(seconds, 0.001);
  flight.speedX = (owl.x - previousX) / time;
  poseInFlight(flight, (owl.y - previousY) / time, seconds, now);
  return progress === 1;
}

function updateSwoop(flight, seconds, now) {
  const progress = Math.min(1, (now - flight.startTime) / 1000 / flight.duration);
  const targetY = getSurface(flight.ledge).y;
  const highest = owlButton.offsetHeight + 20 - window.innerHeight;
  const hoverX = flight.startX + (flight.targetX - flight.startX) * 0.55;
  const hoverY = Math.max(highest, Math.min(flight.startY, targetY) - swoopHeight);

  if (progress < 0.35) {
    const rise = smoothStep(progress / 0.35);
    owl.x = flight.startX + (hoverX - flight.startX) * rise;
    owl.y = flight.startY + (hoverY - flight.startY) * rise;
    owl.tilt = owl.direction * 10 * rise;
  } else if (progress < hoverEnd) {
    owl.x = hoverX;
    owl.y = hoverY + Math.sin(now / 90) * 3;
    owl.tilt *= 1 - easeAmount(8, seconds);
  } else {
    const dive = ((progress - hoverEnd) / (1 - hoverEnd)) ** 2;
    owl.x = hoverX + (flight.targetX - hoverX) * dive;
    owl.y = hoverY + (targetY - hoverY) * dive;
    owl.tilt = owl.direction * 16 * (1 - dive);
    startDive(flight);
  }
  return progress === 1;
}

function startDive(flight) {
  if (owl.mode === 'dive') {
    return;
  }
  setOwlMode('dive');
  if (flight.onDive) {
    setTimeout(flight.onDive, 180);
  }
}

function startTrip(stop, now) {
  owl.nextStop = null;
  if (stop.ledge && !canGoTo(stop.ledge)) {
    rest(now, 600);
    return;
  }

  const distanceX = stop.x - owl.x;
  const distanceY = getSurface(stop.ledge).y - owl.y;
  const distance = Math.hypot(distanceX, distanceY);
  const isClose = Math.abs(distanceX) < leapWidth;
  const details = { ledge: stop.ledge, targetX: stop.x };
  owl.direction = Math.sign(distanceX) || 1;

  if (isClose && Math.abs(distanceY) < leapHeight) {
    startFlight('leap', { ...details, duration: limit(0.45 + distance / 520, 0.55, 1.1), arc: 34 + distance * 0.18 });
  } else if (isClose && !stop.ledge) {
    startFall();
  } else if (Math.random() < swoopChance) {
    startFlight('swoop', { ...details, duration: limit(distance / 260, 1.8, 3.4) });
  } else {
    startFlight('trip', { ...details, duration: limit(distance / 230, 1.6, 4.2), arc: 50 });
  }
}

function goTo(stop, now) {
  const surface = getSurface(owl.ledge);
  const startX = limit(stop.x, surface.left, surface.right);
  if (Math.abs(startX - owl.x) > window.innerWidth * 0.45) {
    startTrip(stop, now);
    return;
  }
  owl.walkTo = startX;
  owl.nextStop = stop;
}

function startNextActivity(now) {
  const surface = getSurface(owl.ledge);
  const hasRoomToWalk = surface.right - surface.left > 50;
  const luck = Math.random();
  const hour = new Date().getHours();
  const nap = hour >= 6 && hour < 18 ? napChance.day : napChance.night;
  owl.isNapping = false;

  if (!owl.ledge && luck < nap) {
    owl.isNapping = true;
    owl.stayUntil = now + randomBetween(7000, 12000);
  } else if (hasRoomToWalk && luck < nap + strollChance) {
    owl.walkTo = pickSpot(owl.ledge);
  } else {
    goTo(chooseNextStop(), now);
  }
}

function walk(now, seconds) {
  const surface = getSurface(owl.ledge);
  const distance = limit(owl.walkTo, surface.left, surface.right) - owl.x;
  if (Math.abs(distance) > 2) {
    owl.direction = Math.sign(distance);
    owl.x += owl.direction * Math.min(Math.abs(distance), walkSpeed * seconds);
    setOwlMode('walk');
    return;
  }

  owl.walkTo = null;
  if (owl.nextStop && owl.nextStop.ledge !== owl.ledge) {
    startTrip(owl.nextStop, now);
  } else {
    owl.nextStop = null;
    rest(now, randomBetween(2600, 6400));
  }
}

function rideLedge() {
  const surface = getSurface(owl.ledge);
  if (canStayOn(owl.ledge)) {
    owl.x = limit(owl.x, surface.left, surface.right);
    owl.y = surface.y;
    return;
  }
  if (surface.y >= 0 && owl.y > -60) {
    stopRoute();
    owl.y = 0;
    return;
  }
  startFall();
}

function updateOnSurface(now, seconds) {
  owl.tilt = 0;
  if (now < owl.busyUntil) {
    setOwlMode('idle');
  } else if (owl.walkTo !== null) {
    walk(now, seconds);
  } else if (now < owl.stayUntil) {
    setOwlMode(owl.isNapping ? 'sleep' : 'idle');
  } else {
    startNextActivity(now);
  }
}

function updateFlight(now, seconds) {
  const { flight } = owl;
  if (flight.ledge && !canStayOn(flight.ledge)) {
    startFall();
    return;
  }
  if (flights[flight.type](flight, seconds, now)) {
    landOwl(now);
  }
}

function updateOwl(now, seconds) {
  if (owlButton.hidden) {
    return;
  }
  if (!drag) {
    if (owl.ledge) {
      rideLedge();
    }
    if (owl.flight) {
      updateFlight(now, seconds);
    } else {
      updateOnSurface(now, seconds);
    }
    owl.x = limit(owl.x, 0, getFarthestX());
    placeOwl();
  }
  moveOwlParts(now, seconds);
}

function setUpOwlDragging() {
  owlButton.addEventListener('pointerdown', startDrag);
  owlButton.addEventListener('pointermove', moveDrag);
  owlButton.addEventListener('pointerup', endDrag);
  owlButton.addEventListener('pointercancel', endDrag);
  owlButton.addEventListener('mousedown', (event) => event.preventDefault());
  owlButton.addEventListener('dragstart', (event) => event.preventDefault());
}
