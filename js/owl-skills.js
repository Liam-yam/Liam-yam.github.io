const nightTime = 9000;
const screechTime = 1300;
const mouseHeadStart = 1000;
const mouseWidth = 46;
const mouseDistance = 130;

const allSkills = [screech, turnHead, huntMouse, seeInTheDark];
const calmSkills = [screech, seeInTheDark];

let nextSkill = 0;
let poseTimer;
let nightTimer;

function strikePose(pose, time) {
  owlButton.classList.remove('is-screeching', 'is-happy');
  replayClass(owlButton, pose);
  clearTimeout(poseTimer);
  poseTimer = setTimeout(() => owlButton.classList.remove(pose), time);
}

function screech() {
  saySomething('Skreeee!', screechTime + 300);
  strikePose('is-screeching', screechTime);
  if (document.body.dataset.page === 'home' && window.scrollY < 300) {
    playPortraitIntro();
  }
}

function turnHead() {
  owl.spinStart = performance.now();
  saySomething('270 degrees!', spinTimes.back);
}

function seeInTheDark() {
  saySomething('I see better at night', 2600);
  strikePose('is-happy', 1200);
  document.documentElement.classList.add('night');
  clearTimeout(nightTimer);
  nightTimer = setTimeout(endNight, nightTime);
}

function endNight() {
  document.documentElement.classList.remove('night');
  if (!owlButton.hidden) {
    saySomething('Morning already?');
  }
}

function findMouseSpot() {
  const surface = getSurface(owl.ledge);
  const width = owlButton.offsetWidth;
  const roomLeft = owl.x - surface.left;
  const roomRight = surface.right - owl.x;
  const side = roomRight > roomLeft ? 1 : -1;
  const distance = Math.min(Math.max(roomLeft, roomRight), randomBetween(mouseDistance, mouseDistance * 2));
  if (distance < mouseDistance * 0.7) {
    return null;
  }
  return { x: owl.x + side * distance + (width - mouseWidth) / 2, side };
}

function createMouse(spot) {
  const isOnPage = owl.ledge && !isOwlAtWork();
  const mouse = document.createElement('span');
  mouse.className = isOnPage ? 'mouse is-on-page' : 'mouse';
  mouse.innerHTML = drawMouse();
  document.body.append(mouse);

  const ground = window.innerHeight + owl.y - owlButton.offsetHeight * 0.026;
  const top = ground - mouse.offsetHeight + (isOnPage ? window.scrollY : 0);
  const place = (distance) => `translate(${spot.x + spot.side * distance}px, ${top}px) scaleX(${spot.side})`;

  mouse.style.transform = place(0);
  mouse.animate([{ transform: place(-26), opacity: 0 }, { transform: place(0), opacity: 1 }], { duration: 320, easing: 'ease-out' });
  return {
    escape() {
      const steps = [{ transform: place(0), opacity: 1 }, { transform: place(90), opacity: 1, offset: 0.7 }, { transform: place(130), opacity: 0 }];
      mouse.animate(steps, { duration: 480, easing: 'ease-in', fill: 'forwards' }).onfinish = () => mouse.remove();
    }
  };
}

function huntMouse() {
  const spot = owl.flight ? null : findMouseSpot();
  if (!spot) {
    screech();
    return;
  }

  const { ledge } = owl;
  const mouse = createMouse(spot);
  const ground = window.innerHeight + owl.y;
  owl.busyUntil = performance.now() + mouseHeadStart + 400;
  owl.sound = { x: spot.x, y: ground, until: performance.now() + mouseHeadStart + 400 };
  saySomething('I hear a mouse', mouseHeadStart + 300);

  setTimeout(() => {
    const canPounce = !isDragging() && !owl.flight && !owlButton.hidden && owl.ledge === ledge;
    if (!canPounce) {
      mouse.escape();
      return;
    }
    owl.direction = spot.side;
    startFlight('swoop', {
      ledge,
      targetX: spot.x - (owlButton.offsetWidth - mouseWidth) / 2,
      duration: 1.7,
      onDive: mouse.escape,
      onLand: () => saySomething('So close!')
    });
  }, mouseHeadStart);
}

function showNextSkill() {
  if (wasDragged()) {
    return;
  }
  const skills = reduceMotion ? calmSkills : allSkills;
  owl.isNapping = false;
  owl.busyUntil = performance.now() + spinTimes.back;
  if (!owl.flight) {
    setOwlMode('idle');
  }
  skills[nextSkill % skills.length]();
  nextSkill += 1;
}
