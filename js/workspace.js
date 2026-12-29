const workspace = find('#workspace');
const popInDelay = 900;
const sipCycle = 13000;
const mugOnDesk = { x: 352, y: 168 };
const mugAtMouth = { x: 249, y: 104 };

let popInTimer;

function isWizardAtWork() {
  return wizardButton.classList.contains('is-at-work');
}

function getSipAmount(now) {
  const time = now % sipCycle;
  const raise = smoothStep(limit((time - 7600) / 1100, 0, 1));
  const lower = smoothStep(limit((time - 10400) / 1200, 0, 1));
  return raise - lower;
}

function getWorkerGlance(now) {
  const isGlancing = isWizardAtWork() && now % 7000 < 2200;
  if (!isGlancing) {
    return { x: Math.sin(now / 900) * 0.45, y: 0.75 };
  }
  const box = find('#workerHead').getBoundingClientRect();
  const pet = getWizardCenter();
  return {
    x: limit((pet.x - box.left - box.width / 2) / 200, -1, 1),
    y: limit((pet.y - box.top - box.height / 2) / 200, -1, 1)
  };
}

const workerGaze = { x: 0, y: 0.75 };

function poseWorker(now, seconds) {
  const sip = getSipAmount(now);
  const glance = getWorkerGlance(now);
  workerGaze.x += (glance.x - workerGaze.x) * easeAmount(5, seconds);
  workerGaze.y += (glance.y - workerGaze.y) * easeAmount(5, seconds);

  const mugX = mugOnDesk.x + (mugAtMouth.x - mugOnDesk.x) * sip;
  const mugY = mugOnDesk.y + (mugAtMouth.y - mugOnDesk.y) * sip - Math.sin(sip * Math.PI) * 10;
  const handX = mugX - 8;
  const armPath = `M298 150Q${334 - sip * 8} ${172 - sip * 4} ${handX + 4} ${mugY - 2}`;
  const headTurn = workerGaze.x * 3 + Math.sin(now / 1300) * 1.6;

  find('#workerMug').setAttribute('transform', `translate(${mugX} ${mugY}) rotate(${sip * -16})`);
  find('#workerArmEdge').setAttribute('d', armPath);
  find('#workerArm').setAttribute('d', armPath);
  find('#workerEyes').setAttribute('transform', `translate(${workerGaze.x * 14} ${workerGaze.y * 10})`);
  find('#workerHead').setAttribute('transform', `translate(${workerGaze.x * 1.6} ${Math.sin(now / 1300) * 0.8}) rotate(${headTurn} 236 122)`);
  workspace.classList.toggle('is-sipping', sip > 0.85);
}

function updateWorkspace(now, seconds) {
  if (!menu.hidden && workspace.offsetHeight > 0) {
    poseWorker(now, seconds);
  }
}

function popWizardIn() {
  wizardButton.classList.add('is-at-work');
  const ledge = pickRandom(getOpenLedges());
  if (!ledge) {
    wizardButton.classList.remove('is-at-work', 'is-teleporting');
    return;
  }

  const now = performance.now();
  stopRoute();
  wizard.ledge = ledge;
  wizard.lastLedge = null;
  wizard.x = pickSpot(ledge);
  wizard.y = getSurface(ledge).y;
  wizard.busyUntil = now + 1600;
  rest(now, 3200);
  placeWizard();
  wizardButton.getBoundingClientRect();
  wizardButton.classList.remove('is-teleporting');
  showSparkles(getWizardPoint(83, 90), 14, 80);
  saySomething('Just popping in!', 2200);
}

function startWorkday() {
  const canVisit = !wizardButton.hidden && !reduceMotion && workspace.offsetHeight > 0;
  if (canVisit) {
    wizardButton.classList.add('is-teleporting');
    clearTimeout(popInTimer);
    popInTimer = setTimeout(popWizardIn, popInDelay);
  }
}

function endWorkday() {
  clearTimeout(popInTimer);
  wizardButton.classList.remove('is-at-work', 'is-teleporting');
}

function setUpWorkspace() {
  workspace.innerHTML = drawWorkspace();
  poseWorker(0, 1);
}
