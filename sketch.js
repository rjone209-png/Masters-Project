
const ICON_RADIUS = 44;
const LABEL_WIDTH = 140;
const LABEL_GAP = 12;
const EDGE_MARGIN = 20;

const MIN_WAIT_MS = 600;
const MAX_WAIT_MS = 1600;

const ICON_LIFETIME = 1800;
const CUT_TIME = 400;
const GAME_TIME = 100000;

let woodBackground;
let currentIcon = null;
let nextIconAt = 0;

let score = 0;
let gameStart = 0;
let soundContext;

// SET UP THE CANVAS AND INPUT
function setup() {
  const canvas = createCanvas(640, 480);
  textFont("Arial");

  woodBackground = makeWood();

  canvas.elt.style.touchAction = "none";

  canvas.elt.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    const bounds = canvas.elt.getBoundingClientRect();

    const x =
      (event.clientX - bounds.left) * width / bounds.width;

    const y =
      (event.clientY - bounds.top) * height / bounds.height;

    tapIcon(x, y);
  });

  gameStart = millis();
  spawnIcon();
}

// UPDATE THE GAME
function draw() {
  image(woodBackground, 0, 0);

  const timeLeft = max(
    0,
    ceil((GAME_TIME - (millis() - gameStart)) / 1000)
  );

  // STOP WHEN THE TIMER REACHES ZERO
  if (timeLeft === 0) {
    currentIcon = null;
    drawTimeUp();
    return;
  }

  // SPAWN A NEW ICON
  if (!currentIcon && millis() >= nextIconAt) {
    spawnIcon();
  }

  if (currentIcon) {

    // SHOW THE CUTTING ANIMATION
    if (currentIcon.cutAt > 0) {
      drawCutIcon(currentIcon);

      if (millis() - currentIcon.cutAt >= CUT_TIME) {
        removeIcon();
      }
    }

    // REMOVE A MISSED ICON
    else if (millis() >= currentIcon.expiresAt) {
      removeIcon();
    }

    // DRAW THE NORMAL ICON
    else {
      drawIcon(currentIcon);
    }
  }

  drawScoreAndTimer(timeLeft);
}

// SPAWN RANDOM SHRIMP OR GOLDEN FISH
function spawnIcon() {
  const isShrimp = random() < 0.5;

  currentIcon = {
    type: isShrimp ? "shrimp" : "goldenFish",
    name: isShrimp ? "Shrimp" : "Golden fish",

    tapsLeft: isShrimp ? 3 : 1,

    x: random(
      EDGE_MARGIN + ICON_RADIUS,
      width - EDGE_MARGIN - ICON_RADIUS - LABEL_GAP - LABEL_WIDTH
    ),

    y: random(
      EDGE_MARGIN + ICON_RADIUS + 40,
      height - EDGE_MARGIN - ICON_RADIUS
    ),

    expiresAt: millis() + ICON_LIFETIME,
    cutAt: 0
  };
}

// CHECK IF PLAYER TAPPED THE ICON
function tapIcon(x, y) {
  if (!currentIcon) {
    return;
  }

  if (currentIcon.cutAt > 0) {
    return;
  }

  if (millis() >= currentIcon.expiresAt) {
    return;
  }

  if (millis() - gameStart >= GAME_TIME) {
    return;
  }

  const distanceFromIcon = dist(
    x,
    y,
    currentIcon.x,
    currentIcon.y
  );

  if (distanceFromIcon > ICON_RADIUS) {
    return;
  }

  currentIcon.tapsLeft -= 1;

  // CUT ICON AND ADD POINTS
  if (currentIcon.tapsLeft === 0) {

    if (currentIcon.type === "shrimp") {
      score += 3;
    } else {
      score += 2;
    }

    currentIcon.cutAt = millis();
    playCrackSound();
  }
}

// REMOVEd ICON AND SCHEDULE THE NEXT ONE
function removeIcon() {
  currentIcon = null;

  nextIconAt =
    millis() + random(MIN_WAIT_MS, MAX_WAIT_MS);
}

// DRAWing THE TWO CUT HALVES

function drawCutIcon(icon) {
  const progress = min(
    1,
    (millis() - icon.cutAt) / CUT_TIME
  );

  const movement = progress * 28;

  drawHalf(icon, "left", movement);
  drawHalf(icon, "right", movement);
}

// Drawing ONE HALF OF THE FOOD
function drawHalf(icon, side, movement) {
  push();

  const direction = side === "left" ? -1 : 1;

  translate(
    icon.x + direction * movement,
    icon.y + movement / 3
  );

  //  SHOW THE CORRECT HALF
  drawingContext.beginPath();

  if (side === "left") {
    drawingContext.rect(
      -ICON_RADIUS,
      -ICON_RADIUS,
      ICON_RADIUS,
      ICON_RADIUS * 2
    );
  } else {
    drawingContext.rect(
      0,
      -ICON_RADIUS,
      ICON_RADIUS,
      ICON_RADIUS * 2
    );
  }

  drawingContext.clip();

  noStroke();
  fill("#fff2d0");
  circle(0, 0, ICON_RADIUS * 2);

  drawFoodArtwork(icon.type, 0, 0);

  pop();
}

// SHORT CRACKING SOUND
function playCrackSound() {
  if (!soundContext) {
    soundContext = new (
      window.AudioContext || window.webkitAudioContext
    )();
  }

  if (soundContext.state === "suspended") {
    soundContext.resume();
  }

  const duration = 0.08;
  const sampleCount =
    floor(soundContext.sampleRate * duration);

  const buffer = soundContext.createBuffer(
    1,
    sampleCount,
    soundContext.sampleRate
  );

  const data = buffer.getChannelData(0);

  // CREATE A QUICK CRACKLING NOISE
  for (let i = 0; i < data.length; i++) {
    data[i] =
      random(-1, 1) * (1 - i / data.length);
  }

  const source = soundContext.createBufferSource();
  const volume = soundContext.createGain();

  source.buffer = buffer;
  volume.gain.value = 0.12;

  source.connect(volume);
  volume.connect(soundContext.destination);

  source.start();
}

// DISPLAY SCORE AND TIMER
function drawScoreAndTimer(timeLeft) {
  push();

  noStroke();
  fill("#fff2d0");

  rect(10, 10, 150, 42, 10);
  rect(width - 170, 10, 160, 42, 10);

  fill("#4b2814");
  textSize(20);
  textAlign(CENTER, CENTER);

  text("Score: " + score, 85, 31);
  text("Time: " + timeLeft, width - 90, 31);

  pop();
}

// BASIC TIME-UP SCREEN
function drawTimeUp() {
  push();

  noStroke();
  fill(0, 180);
  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);

  fill(255);
  textSize(42);
  text("TIME'S UP!", width / 2, 190);

  textSize(25);
  text("Final Score: " + score, width / 2, 250);

  textSize(17);
  text("Refresh to play again", width / 2, 300);

  pop();
}

// DRAW THE ICON AND ITS TAP LABEL
function drawIcon(icon) {
  push();

  noStroke();
  fill("#fff2d0");
  circle(icon.x, icon.y, ICON_RADIUS * 2);

  drawFoodArtwork(icon.type, icon.x, icon.y);

  const labelX =
    icon.x + ICON_RADIUS + LABEL_GAP;

  rect(labelX, icon.y - 26, LABEL_WIDTH, 52, 10);

  fill("#4b2814");
  textAlign(CENTER, CENTER);
  textSize(15);

  text(
    icon.name,
    labelX + LABEL_WIDTH / 2,
    icon.y - 10
  );

  const label =
    icon.tapsLeft === 1
      ? "1 tap left"
      : icon.tapsLeft + " taps left";

  text(
    label,
    labelX + LABEL_WIDTH / 2,
    icon.y + 11
  );

  pop();
}

// DRAW THE SHRIMP OR GOLDEN FISH
function drawFoodArtwork(type, x, y) {
  push();
  translate(x, y);

  if (type === "shrimp") {
    // Curled body.
    noFill();

    stroke("#d96542");
    strokeWeight(20);
    arc(-4, 2, 45, 46, -PI * 0.8, PI * 0.6);

    stroke("#ffb08a");
    strokeWeight(14);
    arc(-4, 2, 45, 46, -PI * 0.8, PI * 0.6);

    // Tail.
    noStroke();
    fill("#ed7957");
    triangle(-11, 22, -29, 25, -24, 37);
    triangle(-11, 22, -5, 39, 2, 28);

    // Head and eye.
    fill("#ffb08a");
    ellipse(-21, -14, 26, 22);

    fill("#382518");
    circle(-26, -18, 5);

    // Antennae.
    noFill();
    stroke("#b74f30");
    strokeWeight(2);

    bezier(-29, -17, -42, -32, -22, -42, -5, -35);
    bezier(-29, -13, -42, -20, -40, -32, -28, -35);
  } else {
    // Tail and fins.
    noStroke();
    fill("#e68b13");

    triangle(18, 0, 40, -18, 40, 18);
    triangle(-8, -12, 8, -28, 20, -12);
    triangle(-5, 12, 10, 24, 21, 12);

    // Golden body.
    fill("#ffc52e");
    ellipse(-3, 0, 62, 37);

    // Highlight.
    fill("#ffe58c");
    ellipse(-9, -7, 34, 10);

    // Side fin.
    fill("#ef9f18");
    ellipse(6, 6, 20, 13);

    // Eye.
    fill(255);
    circle(-20, -6, 9);

    fill("#382518");
    circle(-21, -6, 4);

    // Mouth.
    stroke("#ae6913");
    strokeWeight(2);
    line(-32, 5, -27, 5);
  }

  pop();
}

// MY WOOD BACKGROUND
function makeWood() {
  const wood = createGraphics(width, height);

  for (let y = 0; y < height; y += 80) {
    wood.noStroke();
    wood.fill(y % 160 === 0 ? "#b77b49" : "#a76b3c");
    wood.rect(0, y, width, 80);

    wood.noFill();
    wood.stroke(105, 57, 25, 85);
    wood.strokeWeight(1);

    for (let grainY = 10; grainY < 80; grainY += 10) {
      wood.beginShape();

      for (let x = 0; x <= width; x += 10) {
        const wave =
          sin(x * 0.02 + grainY + y) * 3;

        wood.vertex(x, y + grainY + wave);
      }

      wood.endShape();
    }

    wood.ellipse(140 + (y % 160), y + 40, 46, 12);
    wood.ellipse(140 + (y % 160), y + 40, 26, 6);

    wood.stroke("#6e4225");
    wood.strokeWeight(3);
    wood.line(0, y, width, y);
  }

  return wood;
}
