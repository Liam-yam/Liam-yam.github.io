const portraitButton = find('#portrait');
const introTime = 2400;
const idleAfter = 2600;

const gaze = { x: 0, y: 0, eyeX: 0, eyeY: 0 };

let introTimer;

function playPortraitIntro() {
  const drawing = find('#portraitDrawing');
  replayClass(drawing, 'is-drawing');
  clearTimeout(introTimer);
  introTimer = setTimeout(() => drawing.classList.remove('is-drawing'), introTime);
}

function lookAt(point) {
  const box = portraitButton.getBoundingClientRect();
  const centerX = box.left + box.width / 2;
  const centerY = box.top + box.height * 0.38;
  return {
    x: limit((point.x - centerX) / (window.innerWidth * 0.42), -1, 1),
    y: limit((point.y - centerY) / (window.innerHeight * 0.5), -1, 1)
  };
}

function lookAround(now) {
  return {
    x: Math.sin(now / 1800) * 0.75,
    y: Math.sin(now / 1200) * 0.4
  };
}

function chooseGaze(now) {
  const isIdle = now - pointer.lastMove > idleAfter;
  const canWatchWizard = isWizardAwake() && window.scrollY < 400;

  if (canWatchWizard && (isIdle || isWizardFlying())) {
    const target = lookAt(getWizardCenter());
    return { x: target.x, y: target.y * 0.62 };
  }
  if (isIdle) {
    return lookAround(now);
  }
  return lookAt(pointer);
}

function movePortrait() {
  for (const layer of portraitButton.querySelectorAll('[data-depth-x]')) {
    const x = gaze.x * layer.dataset.depthX;
    const y = gaze.y * layer.dataset.depthY;
    layer.setAttribute('transform', `translate(${x} ${y})`);
  }

  find('#portraitHead').setAttribute('transform', `translate(${gaze.x * 9} ${gaze.y * 7}) rotate(${gaze.x * 3.2} 352 520)`);
  find('#portraitEyes').setAttribute('transform', `translate(${gaze.eyeX * 11} ${gaze.eyeY * 8})`);

  const armY = 306 + gaze.y * 8;
  const leftX = 252 + gaze.x * 15;
  const rightX = 450 + gaze.x * 15;
  const leftEarX = Math.min(leftX, 241 + gaze.x * 5);
  const rightEarX = Math.max(rightX, 461 + gaze.x * 5);
  find('#leftGlassesArm').setAttribute('d', `M${leftX} ${armY}L${leftEarX} 302`);
  find('#rightGlassesArm').setAttribute('d', `M${rightX} ${armY}L${rightEarX} 302`);
}

function updatePortrait(now, seconds) {
  if (document.body.dataset.page !== 'home') {
    return;
  }
  const target = chooseGaze(now);
  const headEase = easeAmount(4.6, seconds);
  const eyeEase = easeAmount(13, seconds);
  gaze.x += (target.x - gaze.x) * headEase;
  gaze.y += (target.y - gaze.y) * headEase;
  gaze.eyeX += (target.x - gaze.eyeX) * eyeEase;
  gaze.eyeY += (target.y - gaze.eyeY) * eyeEase;
  movePortrait();
}

function blink() {
  const steps = [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.06)' }, { transform: 'scaleY(1)' }];
  for (const eye of portraitButton.querySelectorAll('.portrait-eye')) {
    eye.animate(steps, { duration: 190, easing: 'ease-in-out' });
  }
  setTimeout(blink, randomBetween(1900, 4700));
}

function setUpPortrait() {
  portraitButton.innerHTML = drawPortrait();
  portraitButton.addEventListener('click', playPortraitIntro);
  movePortrait();
  if (!reduceMotion) {
    setTimeout(blink, idleAfter);
  }
}
