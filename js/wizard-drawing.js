const wizardShapes = {
  body: 'M56 72H110Q124 72 124 86V116Q124 130 110 130H56Q42 130 42 116V86Q42 72 56 72Z',
  cape: 'M50 82C38 102 31 122 22 139Q33 147 44 139Q54 147 64 140H104Q114 147 124 139Q135 147 146 139C137 122 128 102 116 82Z',
  hat: 'M50 72C56 48 66 28 80 16C90 7 106 9 114 20C107 18 101 20 99 25C107 40 113 56 116 72C96 64 70 64 50 72Z',
  hatBand: 'M53 65C72 57 96 57 114 64L117 75C96 67 70 67 49 76Z',
  hatBrim: 'M26 82C40 69 66 66 84 66C104 66 128 69 144 78C149 82 145 88 137 87C104 79 64 80 36 91C27 93 21 88 26 82Z',
  leftArm: 'M45 104Q34 105 29 98',
  rightArm: 'M121 103Q133 103 136 111',
  wand: 'M29 100L14 62',
  owl: 'M-14 0C-14-10-10-16-14-24C-9-23-5-20 0-20C5-20 9-23 14-24C10-16 14-10 14 0C14 12 8 19 0 19C-8 19-14 12-14 0Z',
  owlLeftWing: 'M-11-6C-21-17-33-14-38-3C-31-5-28 0-22 0C-19 5-14 5-11 3Z',
  owlRightWing: 'M11-6C21-17 33-14 38-3C31-5 28 0 22 0C19 5 14 5 11 3Z',
  broomStick: 'M8 138L178 132',
  broomBrush: 'M12 129C-4 121-22 119-39 125C-34 130-38 134-43 138C-36 141-38 147-36 153C-20 156-2 153 12 147Z',
  broomHalo: 'M10 138L176 133L12 146C-2 153-20 156-36 152C-38 146-36 141-42 138C-38 134-34 131-38 126C-22 120-4 122 12 130Z'
};

const wizardLegs = [47, 65, 88, 106];
const wizardEyes = [64, 102];
const wizardCheeks = [54, 112];
const owlEyes = [-6, 6];

const hatStars = [
  { x: 86, y: 40, size: 7 },
  { x: 100, y: 50, size: 4.2 },
  { x: 76, y: 52, size: 3.6 }
];

const parachuteEdges = [0, 28, 55, 83, 111, 138, 166];
const parachuteRopes = ['M0-36L52 86', 'M28-36L58 80', 'M138-36L108 80', 'M166-36L114 86'];

function createStar(centerX, centerY, size) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? size : size * 0.46;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join('L')}Z`;
}

function drawTube(path, className) {
  return `<path class="tube ${className}" d="${path}" /><path class="tube-inside ${className}" d="${path}" />`;
}

function drawShifted(path, className) {
  return `
    <path class="skin" d="${path}" />
    <path class="${className}" transform="translate(4 3)" d="${path}" />
    <path class="line" d="${path}" />
  `;
}

function drawWizardLegs() {
  let html = '';
  for (const x of wizardLegs) {
    html += `
      <g class="wizard-leg">
        <path class="outlined wizard-skin" d="M${x} 122V145Q${x} 150 ${x + 5} 150H${x + 8}Q${x + 13} 150 ${x + 13} 145V122" />
      </g>
    `;
  }
  return html;
}

function drawWizardFace() {
  let openEyes = '';
  let happyEyes = '';
  let sleepyEyes = '';
  let cheeks = '';

  for (const x of wizardEyes) {
    openEyes += `
      <rect class="solid" x="${x - 4.5}" y="94" width="9" height="16" rx="4.5" />
      <circle class="eye-shine" cx="${x + 2}" cy="98.5" r="2" />
    `;
    happyEyes += `<path class="line" d="M${x - 7} 105Q${x} 95 ${x + 7} 105" />`;
    sleepyEyes += `<path class="line" d="M${x - 7} 104Q${x} 113 ${x + 7} 104" />`;
  }
  for (const x of wizardCheeks) {
    cheeks += `<ellipse class="wizard-cheek" cx="${x}" cy="115" rx="5.5" ry="3.2" />`;
  }

  return `
    <g id="wizardFace">
      ${cheeks}
      <g id="wizardEyes"><g class="wizard-eyes eyes-open">${openEyes}</g></g>
      <g class="wizard-eyes eyes-happy">${happyEyes}</g>
      <g class="wizard-eyes eyes-sleepy">${sleepyEyes}</g>
      <path class="line line-thin" d="M76 112Q83 119 90 112" />
    </g>
  `;
}

function drawOwl() {
  let eyes = '';
  let pupils = '';
  for (const x of owlEyes) {
    eyes += `<circle class="outlined line-thin" cx="${x}" cy="-7" r="6" />`;
    pupils += `<circle class="solid" cx="${x}" cy="-7" r="2.9" />`;
  }

  return `
    <g class="owl">
      <g transform="translate(129 51)">
        <path class="outlined fill owl-wing owl-wing-left" d="${wizardShapes.owlLeftWing}" />
        <path class="outlined fill owl-wing owl-wing-right" d="${wizardShapes.owlRightWing}" />
        <path class="owl-feet" d="M-4 18V21M4 18V21" />
        <path class="skin" d="${wizardShapes.owl}" />
        <path class="fill" transform="translate(2 1)" d="${wizardShapes.owl}" />
        <ellipse class="skin" cx="0" cy="9" rx="7.5" ry="8" />
        <path class="line line-thin" d="${wizardShapes.owl}" />
        <path class="line line-tiny" d="M-4 7L-2 9.5L0 7L2 9.5L4 7M-2 12L0 14.5L2 12" />
        <g class="owl-eyes">${eyes}<g id="owlPupils">${pupils}</g></g>
        <path class="amber" d="M-3-3H3L0 3Z" />
      </g>
    </g>
  `;
}

function drawHat() {
  let stars = '';
  for (const star of hatStars) {
    stars += `<path class="amber" d="${createStar(star.x, star.y, star.size)}" />`;
  }

  return `
    <g class="hat">
      <g id="wizardHat">
        <path class="outlined solid" d="${wizardShapes.hat}" />
        <path class="hat-shine" d="M66 50C70 38 77 29 85 22" />
        ${stars}
        <path class="outlined amber" d="${wizardShapes.hatBand}" />
        <path class="outlined solid" d="${wizardShapes.hatBrim}" />
        <path class="hat-shine" d="M39 81C60 74 104 73 130 80" />
        ${drawOwl()}
      </g>
    </g>
  `;
}

function drawWand() {
  return `
    <g class="wand">
      ${drawTube(wizardShapes.wand, 'tube-wand')}
      ${drawTube(wizardShapes.leftArm, 'tube-arm')}
      <path class="outlined amber wand-star" d="${createStar(12, 54, 12.5)}" />
    </g>
  `;
}

function drawBroom() {
  return `
    <g class="broom">
      <g id="wizardBroom">
        <path class="halo" d="${wizardShapes.broomHalo}" />
        ${drawTube(wizardShapes.broomStick, 'tube-broom')}
        <path class="outlined amber" d="${wizardShapes.broomBrush}" />
        <path class="line line-thin" d="M4 133Q-12 128-27 129M4 138H-30M4 143Q-12 148-26 147" />
        <path class="solid" d="M7 127H18V149H7Z" />
      </g>
    </g>
  `;
}

function drawParachute() {
  let panels = '';
  for (let i = 0; i < parachuteEdges.length - 1; i++) {
    const start = parachuteEdges[i];
    const end = parachuteEdges[i + 1];
    const middle = (start + end) / 2;
    const color = i % 2 === 0 ? 'fill' : 'skin';
    panels += `<path class="outlined ${color}" d="M83-112Q${start} -107 ${start} -36Q${middle} -48 ${end} -36Q${end} -107 83-112Z" />`;
  }

  return `
    <g class="parachute">
      <path class="halo" d="M83-112Q0 -107 0 -36H166Q166 -107 83-112Z" />
      <path class="line line-thin" d="${parachuteRopes.join('')}" />
      ${panels}
      <path class="outlined amber" d="${createStar(83, -74, 14)}" />
    </g>
  `;
}

function drawWizard() {
  return `
    <svg class="drawing" id="wizardDrawing" viewBox="0 0 170 156" aria-hidden="true">
      <g class="wizard-figure">
        <g id="wizardTilt">
          ${drawParachute()}
          <g class="halo">
            <path d="${wizardShapes.body}" />
            <path d="${wizardShapes.cape}" />
            <path d="${wizardShapes.hat}" />
            <path d="${wizardShapes.hatBrim}" />
            <path d="M42 104L28 97L13 60" />
            <circle cx="129" cy="49" r="17" />
          </g>
          <g class="cape">${drawShifted(wizardShapes.cape, 'fill')}</g>
          ${drawBroom()}
          ${drawWizardLegs()}
          <g class="wizard-body">
            ${drawTube(wizardShapes.rightArm, 'tube-arm')}
            ${drawWand()}
            ${drawShifted(wizardShapes.body, 'wizard-skin')}
            ${drawWizardFace()}
            ${drawHat()}
          </g>
        </g>
      </g>
      <g class="snore">
        <text x="22" y="44">z</text>
        <text x="10" y="26">z</text>
      </g>
    </svg>
    <span class="speech" id="wizardSpeech"></span>
  `;
}
