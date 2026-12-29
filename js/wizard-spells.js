const nightTime = 9000;
const castTime = 1560;
const owlFlightTime = 2900;

const spells = [castStars, castOwl, castNight];

let nextSpell = 0;
let castTimer;
let owlTimer;
let nightTimer;

function getWandTip() {
  return getWizardPoint(12, 54);
}

function castStars() {
  saySomething('Ta-da!');
  for (let i = 0; i < 4; i++) {
    setTimeout(() => showSparkles(getWandTip(), 9, 120), i * 260);
  }
  if (document.body.dataset.page === 'home' && window.scrollY < 300) {
    playPortraitIntro();
  }
}

function castOwl() {
  saySomething('Hoot, hoot!', 2400);
  replayClass(wizardButton, 'is-owl-flying');
  clearTimeout(owlTimer);
  owlTimer = setTimeout(() => wizardButton.classList.remove('is-owl-flying'), owlFlightTime);
}

function castNight() {
  saySomething('Lights out!');
  showSparkles(getWandTip(), 18, 190);
  document.documentElement.classList.add('night');
  clearTimeout(nightTimer);
  nightTimer = setTimeout(endNight, nightTime);
}

function endNight() {
  document.documentElement.classList.remove('night');
  if (!wizardButton.hidden) {
    saySomething('And back!');
  }
}

function castNextSpell() {
  if (wasDragged()) {
    return;
  }
  const now = performance.now();
  wizard.isNapping = false;
  wizard.busyUntil = now + owlFlightTime;
  if (!wizard.flight) {
    setWizardMode('idle');
  }

  replayClass(wizardButton, 'is-casting');
  clearTimeout(castTimer);
  castTimer = setTimeout(() => wizardButton.classList.remove('is-casting'), castTime);

  spells[nextSpell]();
  nextSpell = (nextSpell + 1) % spells.length;
}
