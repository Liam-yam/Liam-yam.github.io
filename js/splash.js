const splash = find('#splash');
const splashDrawTime = 1650;
const splashConnectedTime = 550;
const splashLeaveTime = 1060;
const longestFontWait = 700;
const longestPageWait = 3000;

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function isFirstVisit() {
  try {
    const isFirst = !sessionStorage.getItem('splash');
    sessionStorage.setItem('splash', 'seen');
    return isFirst;
  } catch {
    return true;
  }
}

function leaveSplash() {
  if (splash.classList.contains('is-leaving')) {
    return;
  }
  splash.classList.add('is-leaving');
  if (document.readyState !== 'loading' && document.body.dataset.page === 'home') {
    playPortraitIntro();
  }
  setTimeout(() => splash.remove(), splashLeaveTime);
}

async function playSplash() {
  if (reduceMotion || !isFirstVisit()) {
    splash.remove();
    return;
  }

  const pageReady = new Promise((resolve) => {
    window.addEventListener('load', resolve, { once: true });
  });
  splash.hidden = false;
  splash.addEventListener('click', leaveSplash);
  window.addEventListener('keydown', leaveSplash, { once: true });

  await Promise.race([document.fonts.load('40px "Instrument Serif"'), wait(longestFontWait)]);
  find('#splashStage').innerHTML = drawSplash(findDevice());
  const status = find('#splashStatus');

  await wait(splashDrawTime);
  await Promise.race([pageReady, wait(longestPageWait)]);
  status.textContent = 'Connected';
  await wait(splashConnectedTime);
  leaveSplash();
}

playSplash();
