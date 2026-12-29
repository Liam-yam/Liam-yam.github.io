const faceShape = 'M236 236C230 330 238 400 262 442C290 486 324 508 351 508C378 508 412 486 440 442C464 400 472 330 466 236Z';

const lensShapes = [
  'M252 299C280 289 316 289 337 299C343 322 337 352 319 363C299 372 274 368 262 353C252 339 249 316 252 299Z',
  'M450 299C422 289 386 289 365 299C359 322 365 352 383 363C403 372 428 368 440 353C450 339 453 316 450 299Z'
];

const lensShines = [
  'M262 380L306 280H326L282 380ZM290 380L334 280H341L297 380Z',
  'M375 380L419 280H439L395 380ZM403 380L447 280H454L410 380Z'
];

const portraitEyes = [
  { x: 296, lid: 'M276 322C288 311 306 311 317 321', lowerLid: 'M281 339C290 346 304 346 312 339', white: 'M276 322C288 311 306 311 317 321C317 332 310 342 296 343C283 342 277 333 276 322Z' },
  { x: 407, lid: 'M386 321C397 311 415 311 427 322', lowerLid: 'M391 339C400 346 414 346 422 339', white: 'M386 321C397 311 415 311 427 322C426 333 420 342 407 343C393 342 386 332 386 321Z' }
];

const earShapes = [
  {
    fill: 'M222 334C208 332 206 348 214 354C222 360 220 374 212 374C224 384 236 372 238 356Z',
    lines: ['M238 318C214 296 192 308 192 338C192 372 214 404 242 397', 'M224 332C208 326 202 344 212 352C222 359 219 373 209 371']
  },
  {
    fill: 'M484 334C498 332 500 348 492 354C484 360 486 374 494 374C482 384 470 372 468 356Z',
    lines: ['M464 318C488 296 510 308 510 338C510 372 488 404 460 397', 'M478 332C494 326 500 344 490 352C480 359 483 373 493 371']
  }
];

const collarShapes = [
  'M274 562C262 566 258 574 262 584C284 612 314 630 344 638L352 626C322 612 296 590 274 562Z',
  'M430 562C442 566 446 574 442 584C420 612 390 630 360 638L352 626C382 612 408 590 430 562Z'
];

const shirtLines = [
  'M262 570C216 590 150 592 122 640C110 662 108 690 106 712',
  'M440 570C486 590 552 592 580 640C592 662 594 690 596 712',
  'M352 634L352 716'
];

const neckLines = [
  'M291 474C294 512 290 540 274 562',
  'M413 474C410 512 414 540 430 562'
];

const hairLines = [
  'M344 138C300 146 256 178 234 234',
  'M362 138C408 140 452 176 470 236',
  'M340 154C314 160 288 176 268 202',
  'M322 187C300 206 286 230 281 252'
];

const browLines = [
  'M258 274C276 261 302 260 326 269',
  'M444 274C426 261 400 260 376 269'
];

function drawLines(paths, className = 'line') {
  let html = '';
  for (const path of paths) {
    html += `<path class="${className}" pathLength="1" d="${path}" />`;
  }
  return html;
}

function drawFills(paths, className = 'fill') {
  let html = '';
  for (const path of paths) {
    html += `<path class="${className}" d="${path}" />`;
  }
  return html;
}

function drawLayer(depthX, depthY, content) {
  return `<g data-depth-x="${depthX}" data-depth-y="${depthY}">${content}</g>`;
}

function drawFlesh(content) {
  return `<g class="flesh">${content}</g>`;
}

function drawEars() {
  let html = '';
  for (const ear of earShapes) {
    html += drawLayer(-7, -1, drawFlesh(drawFills([`${ear.lines[0]}Z`], 'skin') + drawFills([ear.fill]) + drawLines(ear.lines)));
  }
  return html;
}

function drawLenses() {
  let html = '';
  for (const [index, shape] of lensShapes.entries()) {
    html += `
      <clipPath id="lens${index}"><path d="${shape}" /></clipPath>
      <path class="skin" d="${shape}" />
      <g class="lens" clip-path="url(#lens${index})">
        <path class="lens-color" d="${shape}" />
        <path class="lens-shine" d="${lensShines[index]}" />
      </g>
    `;
  }
  return html;
}

function drawPortraitEyes() {
  let html = '';
  for (const eye of portraitEyes) {
    html += `
      <g class="portrait-eye" style="transform-origin: ${eye.x}px 326px">
        <path class="eye-white" d="${eye.white}" />
        <circle class="solid" cx="${eye.x}" cy="329" r="8.5" />
        <path class="line" pathLength="1" d="${eye.lid}" />
        <path class="line line-thin lower-lid" d="${eye.lowerLid}" />
      </g>
    `;
  }
  return html;
}

function drawShirt() {
  return `
    <path class="halo" d="M276 566C230 588 152 596 122 646C112 666 110 690 108 706C230 690 300 724 380 728C470 732 540 716 598 706C596 690 592 666 582 646C552 596 474 588 428 566Z" />
    <path class="fill" d="M284 576C240 598 164 604 134 654C122 676 120 700 118 722C116 738 128 740 142 734C214 706 290 712 352 732C424 754 520 748 592 726C606 722 610 712 608 698C606 684 602 668 594 654C564 604 486 598 440 576C414 612 316 616 284 576Z" />
    ${drawLines(shirtLines)}
    <circle class="line" pathLength="1" cx="368" cy="658" r="4.5" />
    <circle class="line" pathLength="1" cx="368" cy="696" r="4.5" />
  `;
}

function drawNeck() {
  return `
    <path class="halo halo-thin" d="M292 460C296 510 292 544 276 566C300 600 330 618 352 626C374 618 404 600 428 566C412 544 408 510 412 460Z" />
    <g class="flesh">
      <path class="skin" d="M291 474C294 512 290 540 274 562C296 590 322 612 352 626C382 612 408 590 430 562C414 540 410 512 413 474Z" />
      <path class="fill" d="M297 482C320 512 384 516 409 482C410 498 410 512 412 526C388 552 322 552 294 524C296 510 297 496 297 482Z" />
      ${drawLines(neckLines)}
      <g class="portrait-breath">${drawLines(['M338 556C346 563 358 563 366 556'])}</g>
    </g>
    ${drawFills(collarShapes, 'skin')}
    ${drawLines(collarShapes)}
  `;
}

function drawFace() {
  return `
    <path class="skin" d="M236 236C230 330 238 400 262 442C290 486 324 508 351 508C378 508 412 486 440 442C464 400 472 330 466 236L352 160Z" />
    <clipPath id="face"><path d="${faceShape}" /></clipPath>
    <g clip-path="url(#face)">
      ${drawLayer(9, 5, drawFills(['M474 356C466 410 440 462 402 484C370 500 336 498 312 484C334 520 420 524 452 470C474 430 480 390 474 356Z']))}
      ${drawLayer(12, 6, drawFills(['M230 226L270 300L330 272L320 250L262 236ZM472 226L434 300L374 272L384 250L440 236Z'], 'fill fill-soft'))}
    </g>
    ${drawLines(['M236 300C232 356 240 408 262 442C290 486 324 508 351 508C378 508 412 486 440 442C462 408 470 356 466 300'])}
  `;
}

function drawMouth() {
  return `
    <pattern id="mustache" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
      <path class="mustache-hair" d="M3 0V6" />
    </pattern>
    <path class="lens" fill="url(#mustache)" d="M300 423C312 410 336 402 352 409C368 402 392 410 404 423C386 420 368 419 352 420C336 419 318 420 300 423Z" />
    ${drawLines(['M312 434C336 444 368 444 396 429'])}
    ${drawFills(['M334 452C346 460 362 460 374 451C368 468 342 469 334 452Z'])}
  `;
}

function drawNose() {
  return drawFills(['M356 326L377 380C382 394 366 398 356 402Z'])
    + drawLines(['M339 340C338 358 326 374 328 387C332 399 344 392 353 400C362 392 374 399 378 387']);
}

function drawGlasses() {
  return `
    <g class="shades">${drawLenses()}</g>
    <g class="flesh" id="portraitEyes">${drawPortraitEyes()}</g>
    <g class="shades">
      ${drawLines(lensShapes, 'line line-frame')}
      ${drawLines(['M339 314C346 305 356 305 363 314'], 'line line-frame')}
    </g>
  `;
}

function drawHair() {
  return `
    <path class="fill" d="M246 324C214 296 204 244 224 202C244 148 298 116 346 128L360 140L376 124C426 114 474 144 492 190C512 234 506 292 472 324C476 288 464 246 442 222C414 194 384 184 360 180C334 188 304 204 284 232C258 258 248 288 246 324Z" />
    ${drawLines(['M237 318C202 288 194 238 214 194C234 140 290 104 338 118C334 108 326 102 314 101C332 96 346 104 352 126C356 108 372 100 390 104C378 106 370 110 366 116C420 102 464 134 484 180C504 224 500 288 465 318C470 280 456 238 434 214C406 186 376 176 352 172C326 180 296 196 276 224C250 250 240 280 237 318Z'])}
    ${drawLines(hairLines, 'line line-thin')}
  `;
}

function drawPortrait() {
  return `
    <svg class="drawing" id="portraitDrawing" viewBox="60 70 590 680" aria-hidden="true">
      ${drawLayer(3, 1, drawShirt())}
      ${drawLayer(5, 2, drawNeck())}
      <g id="portraitHead">
        <path class="halo" d="M236 236C230 330 238 400 262 442C290 486 324 508 351 508C378 508 412 486 440 442C464 400 472 330 466 236L484 180L352 130L218 180ZM236 318C212 296 192 308 192 338C192 372 214 404 240 396ZM466 318C490 296 510 308 510 338C510 372 488 404 462 396ZM238 316C202 286 194 236 214 194C234 140 290 104 338 118L352 130L366 114C420 102 464 134 484 180C504 224 500 286 464 316Z" />
        ${drawEars()}
        ${drawFlesh(drawFace())}
        ${drawLayer(13, 8, drawFlesh(drawMouth()))}
        ${drawLayer(19, 10, drawFlesh(drawNose()))}
        <path class="line shades" id="leftGlassesArm" pathLength="1" />
        <path class="line shades" id="rightGlassesArm" pathLength="1" />
        ${drawLayer(15, 8, drawGlasses())}
        ${drawLayer(14, 9, drawFlesh(drawLines(browLines, 'line line-brow')))}
        ${drawLayer(5, 3, drawHair())}
      </g>
    </svg>
  `;
}
