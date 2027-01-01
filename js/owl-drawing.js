const owlShapes = {
  head: 'M83 6C113 6 131 23 131 47C131 71 111 87 83 87C55 87 35 71 35 47C35 23 53 6 83 6Z',
  face: 'M83 25C77 12 58 11 49 22C38 36 45 58 59 70C67 76 77 78 83 84C89 78 99 76 107 70C121 58 128 36 117 22C108 11 89 12 83 25Z',
  crown: 'M83 25C77 12 58 11 49 22C60 17 74 20 83 33C92 20 106 17 117 22C108 11 89 12 83 25Z',
  beak: 'M83 50C78 54 77 62 83 71C89 62 88 54 83 50Z',
  openBeak: 'M76 62C76 76 79 81 83 81C87 81 90 76 90 62C88 66 78 66 76 62Z',
  body: 'M83 66C55 66 45 86 48 106C51 125 66 135 83 135C100 135 115 125 118 106C121 86 111 66 83 66Z',
  tail: 'M66 122L70 144Q83 151 96 144L100 122Z',
  foldedWing: 'M58 74C41 77 31 96 33 114C34 127 41 136 51 140C50 133 54 127 57 121C64 106 64 89 58 74Z',
  foldedFeathers: 'M39 106Q46 110 55 106M38 118Q44 122 53 118',
  openWing: 'M56 76C42 60 22 52 2 55C-22 58 -44 70 -60 89C-53 94 -47 93 -42 90C-43 98 -34 103 -26 99C-26 108 -15 112 -7 107C-5 116 7 119 14 113C20 121 33 121 39 114C47 117 56 112 58 104Z',
  wingTop: 'M56 76C42 60 22 52 2 55C-22 58 -44 70 -60 89C-40 82 -18 78 4 80C24 82 42 88 58 98Z',
  wingFeathers: 'M-42 90L-30 83M-26 99L-15 81M-7 107L0 82M14 113L17 84M39 114L37 91',
  leg: 'M0 122V143',
  foot: 'M-12 150C-12 145 -7 142 0 142C7 142 12 145 12 150Z',
  toes: 'M-4 150V147M4 150V147',
  feather: 'M10 1C17 6 18 15 11 22L10 27L9 22C2 15 3 6 10 1Z'
};

const mouseBody = 'M12 28C10 14 24 8 36 10C48 12 58 20 60 26Q60 28 57 28Z';

const owlEyes = [{ x: 64, slant: 14 }, { x: 102, slant: -14 }];
const owlLegs = [69, 97];
const chestSpots = [[70, 98], [83, 94], [96, 98], [76, 109], [90, 109], [71, 119], [83, 120], [95, 119]];
const wingSpots = [[45, 92], [52, 98], [43, 101]];
const openWingSpots = [[-34, 75], [-14, 67], [6, 66], [25, 70], [-2, 74], [16, 75], [40, 80]];
const headSpots = [[60, 22], [83, 16], [106, 22], [48, 40], [71, 34], [95, 34], [118, 40], [58, 54], [83, 50], [108, 54], [70, 68], [96, 68]];
const soundWaves = ['M140 42Q149 54 140 66', 'M151 34Q165 54 151 74', 'M162 26Q181 54 162 82'];

function drawTube(path, className) {
  return `<path class="tube ${className}" d="${path}" /><path class="tube-inside ${className}" d="${path}" />`;
}

function drawMirrored(content) {
  return `${content}<g transform="translate(166 0) scale(-1 1)">${content}</g>`;
}

function drawSpots(spots, size) {
  let html = '';
  for (const [x, y] of spots) {
    html += `<circle class="owl-spot" cx="${x}" cy="${y}" r="${size}" />`;
  }
  return html;
}

function drawOwlLegs() {
  let html = '';
  for (const x of owlLegs) {
    html += `
      <g transform="translate(${x} 0)">
        <g class="owl-leg">
          ${drawTube(owlShapes.leg, 'tube-owl-leg')}
          <path class="outlined owl-gold" d="${owlShapes.foot}" />
          <path class="line line-thin" d="${owlShapes.toes}" />
        </g>
      </g>
    `;
  }
  return html;
}

function drawOpenWings() {
  return `
    <g class="open-wings">
      ${drawMirrored(`
        <g class="open-wing">
          <path class="owl-white" d="${owlShapes.openWing}" />
          <path class="owl-gold" d="${owlShapes.wingTop}" />
          ${drawSpots(openWingSpots, 1.9)}
          <path class="line line-thin" d="${owlShapes.wingFeathers}" />
          <path class="line" d="${owlShapes.openWing}" />
        </g>
      `)}
    </g>
  `;
}

function drawFoldedWings() {
  return `
    <g class="folded-wings">
      ${drawMirrored(`
        <g class="folded-wing">
          <path class="outlined owl-gold" d="${owlShapes.foldedWing}" />
          ${drawSpots(wingSpots, 1.9)}
          <path class="line line-thin" d="${owlShapes.foldedFeathers}" />
        </g>
      `)}
    </g>
  `;
}

function drawOwlBody() {
  return `
    <g class="owl-torso">
      <path class="owl-white" d="${owlShapes.body}" />
      <path class="fill owl-shade" d="M111 77C121 98 114 127 83 135C100 135 115 125 118 106C120 94 117 84 111 77Z" />
      ${drawSpots(chestSpots, 1.9)}
      <path class="line" d="${owlShapes.body}" />
      ${drawFoldedWings()}
    </g>
  `;
}

function drawOwlEyes() {
  let openEyes = '';
  let happyEyes = '';
  let sleepyEyes = '';
  for (const { x, slant } of owlEyes) {
    openEyes += `
      <ellipse class="solid" cx="${x}" cy="45" rx="7" ry="8.6" transform="rotate(${slant} ${x} 45)" />
      <circle class="eye-shine" cx="${x + 2.4}" cy="41.5" r="2.4" />
    `;
    happyEyes += `<path class="line" d="M${x - 8} 48Q${x} 37 ${x + 8} 48" />`;
    sleepyEyes += `<path class="line" d="M${x - 8} 44Q${x} 53 ${x + 8} 44" />`;
  }
  return `
    <g class="owl-eyes eyes-open">${openEyes}</g>
    <g class="owl-eyes eyes-happy">${happyEyes}</g>
    <g class="owl-eyes eyes-sleepy">${sleepyEyes}</g>
  `;
}

function drawOwlFace() {
  return `
    <g class="owl-face">
      <path class="owl-white" d="${owlShapes.face}" />
      <path class="owl-gold owl-crown" d="${owlShapes.crown}" />
      <path class="owl-smudge" d="M70 50Q75 60 79 62M96 50Q91 60 87 62" />
      <path class="line line-thin" d="M83 30V47" />
      <path class="line" d="${owlShapes.face}" />
      ${drawOwlEyes()}
      <path class="outlined line-thin owl-mouth" d="${owlShapes.openBeak}" />
      <path class="outlined line-thin owl-beak" d="${owlShapes.beak}" />
    </g>
  `;
}

function drawOwlHead() {
  return `
    <g class="owl-head-pose">
      <g class="owl-head">
        <clipPath id="owlHeadShape"><path d="${owlShapes.head}" /></clipPath>
        <path class="owl-gold" d="${owlShapes.head}" />
        ${drawSpots(headSpots, 1.9)}
        <g clip-path="url(#owlHeadShape)">${drawOwlFace()}</g>
        <path class="line" d="${owlShapes.head}" />
      </g>
    </g>
  `;
}

function drawSoundWaves() {
  let waves = '';
  for (const wave of soundWaves) {
    waves += `<path class="line line-thin" d="${wave}" />`;
  }
  return `<g class="sound-waves">${drawMirrored(waves)}</g>`;
}

function drawOwl() {
  return `
    <svg class="drawing owl-drawing" viewBox="0 0 170 156" aria-hidden="true">
      <g class="owl-figure">
        <g class="owl-tilt">
          <g class="halo open-wings">${drawMirrored(`<g class="open-wing"><path d="${owlShapes.openWing}" /></g>`)}</g>
          <g class="halo">
            <path d="${owlShapes.body}" />
            <path d="${owlShapes.head}" />
            <path d="M69 130V146M97 130V146" />
          </g>
          ${drawOpenWings()}
          <path class="outlined owl-gold owl-tail" d="${owlShapes.tail}" />
          ${drawOwlLegs()}
          ${drawOwlBody()}
          ${drawOwlHead()}
          ${drawSoundWaves()}
        </g>
      </g>
      <g class="snore">
        <text x="136" y="26">z</text>
        <text x="148" y="8">z</text>
      </g>
    </svg>
  `;
}

function drawFeather() {
  return `<svg viewBox="0 0 20 28"><path d="${owlShapes.feather}" /><path class="feather-quill" d="M10 6V27" /></svg>`;
}

function drawMouse() {
  return `
    <svg class="drawing" viewBox="0 0 64 32" aria-hidden="true">
      <path class="halo" d="${mouseBody}" />
      <path class="line line-thin" d="M14 24C4 26 2 16 8 12" />
      <path class="outlined mouse-body" d="${mouseBody}" />
      <circle class="outlined mouse-ear" cx="40" cy="10" r="6" />
      <circle class="solid" cx="50" cy="20" r="2" />
      <circle class="solid" cx="60" cy="25" r="2" />
    </svg>
  `;
}
