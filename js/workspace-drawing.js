const rackPorts = [42, 53, 64, 75, 92, 103, 114, 125, 136, 147];
const rackCables = [
  { from: 42, to: 64, color: 'cable-amber' },
  { from: 64, to: 42, color: 'cable-light' },
  { from: 92, to: 114, color: 'cable-amber' },
  { from: 125, to: 103, color: 'cable-light' },
  { from: 147, to: 136, color: 'cable-amber' }
];
const driveBays = [36, 60, 84, 108];

const workspaceHair = 'M237 318C202 288 194 238 214 194C234 140 290 104 338 118C332 96 346 104 352 126C356 108 372 100 390 104C420 102 464 134 484 180C504 224 500 288 465 318C470 280 456 238 434 214C406 186 376 176 352 172C326 180 296 196 276 224C250 250 240 280 237 318Z';

function drawBox(x, y, width, height, radius, className) {
  return `<rect class="${className}" x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" />`;
}

function drawLight(x, y, delay, className = 'light') {
  return `<circle class="${className}" cx="${x}" cy="${y}" r="2.4" style="animation-delay: ${delay}s" />`;
}

function drawPatchPanel(y) {
  let html = drawBox(26, y, 138, 20, 3, 'surface');
  for (const x of rackPorts) {
    html += drawBox(x - 3.5, y + 7, 7, 7, 1, 'solid');
  }
  return html;
}

function drawSwitch(y) {
  let html = drawBox(26, y, 138, 24, 3, 'surface');
  for (const [index, x] of rackPorts.entries()) {
    html += drawLight(x, y + 6, index * -0.37);
    html += drawBox(x - 3.5, y + 12, 7, 7, 1, 'solid');
  }
  return html;
}

function drawRackCables(top, bottom) {
  let html = '';
  for (const cable of rackCables) {
    const path = `M${cable.from} ${top}C${cable.from} ${top + 26} ${cable.to} ${bottom - 24} ${cable.to} ${bottom}`;
    html += `<path class="cable-edge" d="${path}" /><path class="cable ${cable.color}" d="${path}" />`;
  }
  return html;
}

function drawServer(y, delay) {
  let html = drawBox(26, y, 138, 24, 3, 'surface');
  for (const [index, x] of driveBays.entries()) {
    html += drawBox(x, y + 5, 19, 14, 2, 'bay');
    html += drawLight(x + 14, y + 12, delay - index * 0.5);
  }
  return html + drawLight(146, y + 12, 0, 'light light-steady') + drawLight(155, y + 12, delay);
}

function drawBattery(y) {
  let html = drawBox(26, y, 138, 18, 3, 'surface');
  for (let i = 0; i < 5; i++) {
    html += drawBox(38 + i * 12, y + 5, 8, 8, 1, 'battery');
  }
  return html + `<path class="line line-thin" d="M116 ${y + 9}H152" />`;
}

function drawRack() {
  return `
    <svg class="drawing workspace-rack" viewBox="0 0 190 300" aria-hidden="true">
      ${drawBox(24, 288, 18, 12, 2, 'solid')}
      ${drawBox(148, 288, 18, 12, 2, 'solid')}
      ${drawBox(12, 108, 166, 184, 8, 'cabinet')}
      ${drawPatchPanel(120)}
      ${drawSwitch(148)}
      ${drawServer(180, -0.2)}
      ${drawServer(210, -0.9)}
      ${drawServer(240, -1.4)}
      ${drawBattery(269)}
      ${drawRackCables(132, 162)}
      <rect class="workspace-ledge" x="12" y="106" width="166" height="4" />
    </svg>
  `;
}

function drawWorkerHead() {
  let lenses = '';
  let eyes = '';
  let closedEyes = '';
  for (const shape of lensShapes) {
    lenses += `<path class="skin" d="${shape}" /><path class="lens-color" d="${shape}" />`;
  }
  for (const eye of portraitEyes) {
    eyes += `<circle class="solid" cx="${eye.x}" cy="329" r="11" />`;
    closedEyes += `<path class="line" d="M${eye.x - 20} 326Q${eye.x} 344 ${eye.x + 20} 326" />`;
  }

  return `
    <g id="workerHead">
      <g class="worker-head" transform="translate(151 -4) scale(0.24)">
        <g class="flesh">
        <path class="skin" d="M238 306C206 296 192 318 194 342C196 376 220 400 246 396ZM464 306C496 296 510 318 508 342C506 376 482 400 456 396Z" />
        ${drawLines(['M236 312C206 298 192 318 194 342C196 376 220 400 244 396', 'M466 312C496 298 510 318 508 342C506 376 482 400 458 396'])}
        <path class="skin" d="M238 318C232 210 280 150 352 150C424 150 472 210 466 318Z" />
        <path class="skin" d="${faceShape}" />
        <path class="fill" d="M474 356C466 410 440 462 402 484C370 500 336 498 312 484C334 516 420 520 446 466C462 430 470 390 474 356Z" />
        ${drawLines(['M236 300C232 356 240 408 262 442C290 486 324 508 351 508C378 508 412 486 440 442C462 408 470 356 466 300'])}
        <g class="shades">${lenses}</g>
        <g id="workerEyes">${eyes}</g>
        <g class="worker-eyes-closed">${closedEyes}</g>
        <g class="shades">${drawLines([...lensShapes, 'M339 312C346 303 356 303 363 312'])}</g>
        ${drawLines(['M340 392Q352 402 364 392'])}
        ${drawLines(['M262 268C280 257 304 257 324 264', 'M440 268C422 257 398 257 378 264'], 'line line-brow')}
        <path class="mustache" d="M306 420C318 406 338 400 352 407C366 400 386 406 398 420C382 415 366 414 352 416C338 414 322 415 306 420Z" />
        <path class="solid" d="M302 432Q352 446 402 432Q388 480 352 480Q316 480 302 432Z" />
        <path class="teeth" d="M318 440Q352 449 386 440L382 450Q352 458 322 450Z" />
        <ellipse class="worker-cheek" cx="272" cy="408" rx="20" ry="12" />
        <ellipse class="worker-cheek" cx="432" cy="408" rx="20" ry="12" />
        </g>
        <path class="solid worker-hair" d="${workspaceHair}" />
        <path class="hair-shine" d="M254 210C268 172 294 150 322 144M392 138C424 142 448 164 460 190" />
        <path class="headband" d="M206 300C184 110 300 62 352 62C404 62 520 110 498 300" />
        <rect class="outlined-amber" x="178" y="284" width="46" height="104" rx="22" />
        <rect class="outlined-amber" x="480" y="284" width="46" height="104" rx="22" />
      </g>
    </g>
  `;
}

function drawWorkerBody() {
  return `
    <g class="flesh">
      <path class="skin" d="M220 108V126C226 138 246 138 252 126V108Z" />
      <path class="line" d="M220 112V126M252 112V126" />
    </g>
    <g class="worker-body">
      <path class="skin" d="M216 124C178 130 158 146 154 186H318C314 146 294 130 256 124C248 140 224 140 216 124Z" />
      <path class="fill" transform="translate(6 5)" d="M216 124C178 130 158 146 154 186H312C308 146 288 130 250 124C242 140 224 140 216 124Z" />
      <path class="line" d="M216 124C178 130 158 146 154 186M256 124C294 130 314 146 318 186M216 124C224 140 248 140 256 124" />
      ${drawTube('M174 156Q160 178 190 180', 'tube-sleeve')}
    </g>
  `;
}

function drawDesk() {
  return `
    <path class="tube tube-leg" d="M216 250V288M256 250V288" />
    <path class="tube-inside tube-leg" d="M216 250V288M256 250V288" />
    <path class="outlined" d="M206 286Q204 299 190 299H222Q226 299 226 286Z" />
    <path class="outlined worker-foot" d="M246 286Q246 299 250 299H282Q268 299 266 286Z" />
    ${drawBox(74, 188, 300, 78, 3, 'surface')}
    ${drawBox(82, 196, 284, 62, 2, 'desk-stripes')}
    ${drawBox(56, 188, 12, 112, 2, 'surface')}
    ${drawBox(388, 188, 90, 110, 4, 'surface')}
    <path class="line line-thin" d="M388 222H478M388 256H478" />
    <path class="line" d="M424 206H442M424 240H442M424 278H442" />
    ${drawBox(40, 178, 460, 12, 5, 'surface')}
  `;
}

function drawDeskPlant() {
  return `
    <g class="desk-plant">
      <path class="outlined leaf" d="M92 150C76 142 70 122 74 108C90 112 98 132 92 150Z" />
      <path class="outlined leaf" d="M94 150C92 128 100 108 114 100C122 118 112 142 94 150Z" />
      <path class="outlined leaf" d="M96 152C106 136 124 130 138 134C134 148 114 158 96 152Z" />
    </g>
    <path class="outlined-amber" d="M76 150H112L107 178H81Z" />
  `;
}

function drawLaptop() {
  return `
    ${drawBox(182, 128, 106, 50, 6, 'laptop')}
    <path class="laptop-mark" d="M226 144L216 153L226 162M244 144L254 153L244 162M239 142L231 164" />
    ${drawBox(172, 174, 126, 6, 3, 'solid')}
  `;
}

function drawMug() {
  return `
    <g id="workerMug">
      <path class="steam" d="M-5 -20C-9 -26 -1 -30 -5 -37M5 -20C1 -26 9 -30 5 -37" />
      <path class="line" d="M10 -11H15Q20 -11 20 -5Q20 1 14 1H9" />
      <path class="outlined-amber" d="M-11 -15H11V5Q11 9 7 9H-7Q-11 9 -11 5Z" />
      <rect class="outlined hand flesh" x="-15" y="-9" width="14" height="13" rx="6" />
    </g>
  `;
}

function drawFloatingWork() {
  return `
    <g class="floating-work">
      <text x="126" y="112">&lt;/&gt;</text>
      <text x="140" y="112">{ }</text>
      <path d="M128 104L135 111L148 95" />
    </g>
    <g class="floating-music">
      <path d="M322 92V72L338 68V88" /><circle cx="318" cy="92" r="4.5" /><circle cx="334" cy="88" r="4.5" />
      <path d="M346 98V80Q352 82 354 88" /><circle cx="342" cy="98" r="4.5" />
    </g>
  `;
}

function drawWorker() {
  return `
    <svg class="drawing workspace-desk" viewBox="0 0 510 300" aria-hidden="true">
      ${drawFloatingWork()}
      ${drawWorkerBody()}
      ${drawWorkerHead()}
      ${drawDesk()}
      ${drawDeskPlant()}
      ${drawLaptop()}
      <path class="tube tube-sleeve" id="workerArmEdge" />
      <path class="tube-inside tube-sleeve" id="workerArm" />
      ${drawMug()}
      <rect class="workspace-ledge" x="396" y="176" width="104" height="4" />
    </svg>
  `;
}

function drawWorkspace() {
  return `
    ${drawRack()}
    <div class="workspace-cable"><span></span><span></span><span></span></div>
    ${drawWorker()}
    <div class="workspace-ledge workspace-floor"></div>
  `;
}
