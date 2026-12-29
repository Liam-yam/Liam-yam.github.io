const ledgeSelector = [
  '.button:not(form .button)',
  '.hero-band',
  '.about-photo .stripes',
  '.screenshot',
  '.event-photo',
  '.certificate',
  '.certificate-button',
  '.facts',
  '.facts img',
  '.draft',
  '.footer'
].join(', ');

const contentSelector = 'h1, h2, h3, p, a, button, img, li, dt, dd, input, textarea';
const spotsToTry = 5;
const nearbyLedges = 4;

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function getSurface(ledge) {
  if (!ledge) {
    return { left: 8, right: getFarthestX(), y: 0 };
  }
  const box = ledge.getBoundingClientRect();
  const width = wizardButton.offsetWidth;
  const spaceUnderFeet = wizardButton.offsetHeight * 0.026;
  return {
    left: Math.max(0, box.left - width * 0.25),
    right: Math.min(getFarthestX(), box.right - width * 0.73),
    y: box.top - window.innerHeight + spaceUnderFeet
  };
}

function getHeadroom(surface) {
  return window.innerHeight + surface.y - wizardButton.offsetHeight;
}

function canStayOn(ledge) {
  const surface = getSurface(ledge);
  return surface.right > surface.left && surface.y < 0 && getHeadroom(surface) > wizardButton.offsetHeight * -0.45;
}

function canGoTo(ledge) {
  const surface = getSurface(ledge);
  const lowest = isWizardAtWork() ? 0 : wizardButton.offsetHeight * -0.5;
  const ceiling = isWizardAtWork() ? find('#menuSocials').getBoundingClientRect().bottom : 44;
  return surface.right > surface.left && surface.y < lowest && getHeadroom(surface) > ceiling;
}

function getOpenLedges() {
  const selector = isWizardAtWork() ? '.workspace-ledge' : ledgeSelector;
  return [...document.querySelectorAll(selector)].filter(canGoTo);
}

function getLedgeBelow() {
  let highest = null;
  for (const ledge of getOpenLedges()) {
    const surface = getSurface(ledge);
    const isUnderneath = wizard.x >= surface.left && wizard.x <= surface.right && surface.y >= wizard.y;
    const isHigher = !highest || surface.y < getSurface(highest).y;
    if (ledge !== wizard.ledge && isUnderneath && isHigher) {
      highest = ledge;
    }
  }
  return highest;
}

function getDistanceTo(ledge) {
  const surface = getSurface(ledge);
  const nearestX = limit(wizard.x, surface.left, surface.right);
  return Math.hypot(nearestX - wizard.x, surface.y - wizard.y);
}

function countCoveredContent(x, y) {
  const width = wizardButton.offsetWidth;
  const height = wizardButton.offsetHeight;
  const bottom = window.innerHeight + y;
  let covered = 0;
  for (const across of [0.25, 0.5, 0.75]) {
    for (const up of [0.2, 0.5, 0.8]) {
      const elements = document.elementsFromPoint(x + width * across, bottom - height * up);
      const behind = elements.find((element) => !wizardButton.contains(element));
      if (behind && behind.closest(contentSelector)) {
        covered += 1;
      }
    }
  }
  return covered;
}

function pickSpot(ledge) {
  const surface = getSurface(ledge);
  let best = null;
  for (let i = 0; i < spotsToTry; i++) {
    const x = randomBetween(surface.left, surface.right);
    const covered = countCoveredContent(x, surface.y);
    if (!best || covered < best.covered) {
      best = { x, covered };
    }
  }
  return best.x;
}

function chooseNextStop() {
  const ledges = getOpenLedges().filter((ledge) => ledge !== wizard.ledge && ledge !== wizard.lastLedge);
  const isGoingDown = wizard.ledge && !isWizardAtWork() && Math.random() < 0.3;

  if (isGoingDown || ledges.length === 0) {
    wizard.lastLedge = null;
    if (isWizardAtWork()) {
      return { ledge: wizard.ledge, x: pickSpot(wizard.ledge) };
    }
    return { ledge: null, x: wizard.ledge ? limit(wizard.x, 8, getFarthestX()) : pickSpot(null) };
  }

  ledges.sort((first, second) => getDistanceTo(first) - getDistanceTo(second));
  const choices = Math.random() < 0.8 ? ledges.slice(0, nearbyLedges) : ledges;
  const ledge = pickRandom(choices);
  return { ledge, x: pickSpot(ledge) };
}
