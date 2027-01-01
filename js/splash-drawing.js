const deviceShapes = {
  laptop: {
    viewBox: '0 0 120 120',
    ratio: 1,
    fill: 'M24 32H108V86H24Z',
    lines: ['M22 26H98Q102 26 102 30V80H18V30Q18 26 22 26Z', 'M6 80H114L106 94H14Z']
  },
  phone: {
    viewBox: '27 0 66 120',
    ratio: 0.55,
    fill: 'M49 17H81Q91 17 91 27V102Q91 112 81 112H49Q39 112 39 102V27Q39 17 49 17Z',
    lines: ['M44 12H76Q86 12 86 22V98Q86 108 76 108H44Q34 108 34 98V22Q34 12 44 12Z', 'M55 23H65', 'M52 98H68']
  },
  tablet: {
    viewBox: '13 0 94 120',
    ratio: 0.78,
    fill: 'M33 17H97Q105 17 105 25V104Q105 112 97 112H33Q25 112 25 104V25Q25 17 33 17Z',
    lines: ['M28 12H92Q100 12 100 20V100Q100 108 92 108H28Q20 108 20 100V20Q20 12 28 12Z', 'M60 22H60.1', 'M50 99H70']
  },
  globe: {
    viewBox: '0 0 120 120',
    ratio: 1,
    fill: 'M66 19A46 46 0 0 1 66 111A46 46 0 0 1 66 19Z',
    lines: [
      'M60 14A46 46 0 0 1 60 106A46 46 0 0 1 60 14Z',
      'M60 14C34 38 34 82 60 106C86 82 86 38 60 14Z',
      'M60 14V106M14 60H106M21 37Q60 48 99 37M21 83Q60 72 99 83'
    ]
  }
};

const phoneWidth = 600;

function findDevice() {
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  if (!isTouchDevice) {
    return 'laptop';
  }
  return Math.min(screen.width, screen.height) < phoneWidth ? 'phone' : 'tablet';
}

function drawSplashNode(shape, label, litAt) {
  return `
    <div class="splash-node" style="--ratio: ${shape.ratio}; --lit: ${litAt}s">
      <svg class="drawing splash-icon" viewBox="${shape.viewBox}">
        <path class="fill" d="${shape.fill}" />
        ${shape.lines.map((path) => `<path class="line" d="${path}" />`).join('')}
      </svg>
      <p>${label}</p>
    </div>
  `;
}

function drawSplashPortrait() {
  return drawPortrait()
    .replaceAll('id="', 'id="splash-')
    .replaceAll('url(#', 'url(#splash-')
    .replace(/viewBox="[^"]*"/, 'viewBox="150 120 402 402"');
}

function drawSplash(device) {
  const shape = deviceShapes[device];
  return `
    <div class="splash-half splash-half-top"></div>
    <div class="splash-half splash-half-bottom"></div>
    <div class="splash-row" style="--ratio: ${shape.ratio}">
      ${drawSplashNode(shape, 'Your device', 0.1)}
      <div class="splash-link" style="--start: 0.35s"></div>
      ${drawSplashNode(deviceShapes.globe, 'Internet', 0.9)}
      <div class="splash-link" style="--start: 1.05s"></div>
      <div class="splash-node" style="--lit: 1.55s">
        <div class="splash-face">${drawSplashPortrait()}</div>
        <p>My portfolio</p>
      </div>
    </div>
    <p class="splash-status" id="splashStatus">Connecting</p>
    <div class="splash-seam"></div>
  `;
}
