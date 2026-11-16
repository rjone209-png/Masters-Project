const fruits = ['🍎', '🍌', '🍇'];
const initialSweepDuration = 12000;
const minimumSweepDuration = 8000;
const speedIncreasePerFruit = 500;
const speedIncreasePerLevel = 0.15;
const pointsBeforeAcceleration = 3;
const roundDuration = 20000;
const pointsToWin = 10;
const maximumLevel = 3;
const fruitsPerWave = 6;
const fruitLanePositions = [0.12, 0.27, 0.42, 0.58, 0.73, 0.88];
const fruitFallDuration = 5000;
let legElapsed = 0;
let legNumber = 0;
let level = 1;
let score = 0;
let slicedFruits = [];
let fruitCycles = [];
let sweepDuration = initialSweepDuration;
let timeRemaining = roundDuration;
let gameOver = false;
let retryButton;
const juiceParticles = [];
const juiceColors = [
  [[255, 76, 80], [255, 174, 45], [255, 226, 105]],
  [[255, 222, 64], [255, 169, 38], [255, 245, 139]],
  [[157, 76, 214], [218, 91, 157], [255, 155, 190]]
];

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  retryButton = createButton('Try Again');
  retryButton.mousePressed(handleGameOverButton);
  retryButton.style('font-size', '20px');
  retryButton.style('padding', '10px 24px');
  retryButton.hide();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  if (gameOver) {
    const won = score >= pointsToWin;
    background(won ? color(35, 145, 75) : color(180, 35, 45));
    fill(255);
    textSize(36);
    text(won ? 'You Win!' : 'You Failed.', width / 2, height / 2 - 60);
    textSize(24);
    text(`Level ${level}`, width / 2, height / 2 - 20);
    text(`Score: ${score}`, width / 2, height / 2 + 20);
    retryButton.html(
      won ? (level === maximumLevel ? 'Start Over' : 'Next Level') : 'Try Again'
    );
    retryButton.show();
    retryButton.position(
      (width - retryButton.elt.offsetWidth) / 2,
      height / 2 + 60
    );
    return;
  }

  retryButton.hide();
  const frameTime = min(deltaTime, timeRemaining);
  timeRemaining = max(0, timeRemaining - frameTime);
  legElapsed += frameTime;

  while (legElapsed >= sweepDuration) {
    legElapsed -= sweepDuration;
    legNumber += 1;
    sweepDuration = getSweepDuration();
  }

  const sweepProgress = constrain(legElapsed / sweepDuration, 0, 1);
  const isDiagonalLeg = legNumber % 2 === 1;
  const upperPathY = height * 0.35;
  const lowerPathY = height * 0.65;
  const horizontalPathY =
    floor(legNumber / 2) % 2 === 0 ? lowerPathY : upperPathY;
  const diagonalStartY =
    floor((legNumber - 1) / 2) % 2 === 0 ? lowerPathY : upperPathY;
  const diagonalEndY = diagonalStartY === lowerPathY ? upperPathY : lowerPathY;
  const swordX = isDiagonalLeg
    ? lerp(width + 40, -40, sweepProgress)
    : lerp(-40, width + 40, sweepProgress);
  const swordY = isDiagonalLeg
    ? lerp(diagonalStartY, diagonalEndY, sweepProgress)
    : horizontalPathY;

  textSize(56);
  const swordHovered =
    abs(mouseX - swordX) <= textWidth('🗡️') / 2 &&
    abs(mouseY - swordY) <= textSize() / 2;
  const roundElapsed = roundDuration - timeRemaining;
  const fruitPositions = fruitLanePositions.map((lane, index) => {
    const fruitProgress = roundElapsed / fruitFallDuration;
    const cycle = floor(fruitProgress);
    if (fruitCycles[index] !== cycle) {
      fruitCycles[index] = cycle;
      slicedFruits[index] = false;
    }

    const x = width * lane;
    const swordProgressAtFruit = isDiagonalLeg
      ? (width + 40 - x) / (width + 80)
      : (x + 40) / (width + 80);
    const swordYAtFruit = isDiagonalLeg
      ? lerp(diagonalStartY, diagonalEndY, swordProgressAtFruit)
      : horizontalPathY;

    return {
      x,
      y:
        swordYAtFruit +
        (sweepProgress - swordProgressAtFruit) * (height + 120),
      fruitIndex: (cycle * fruitsPerWave + index) % fruits.length
    };
  });

  if (swordHovered) {
    fruitPositions.forEach((fruit, index) => {
      if (dist(swordX, swordY, fruit.x, fruit.y) <= 56 && !slicedFruits[index]) {
        slicedFruits[index] = true;
        score += 1;
        createJuiceBurst(fruit.fruitIndex, fruit.x, fruit.y);
      }
    });
  }

  background(swordHovered ? color(35, 145, 75) : color(180, 35, 45));
  const pathStartX = isDiagonalLeg ? width + 40 : -40;
  const pathEndX = isDiagonalLeg ? -40 : width + 40;
  const pathStartY = isDiagonalLeg ? diagonalStartY : horizontalPathY;
  const pathEndY = isDiagonalLeg ? diagonalEndY : horizontalPathY;
  drawDottedPath(pathStartX, pathStartY, pathEndX, pathEndY);
  fill(255);
  textSize(24);
  text('Keep Going!', width / 2, 30);
  text(`Score: ${score}`, width / 2, 62);
  text(`Level ${level}`, width / 2, 94);
  textAlign(RIGHT, TOP);
  text(`Time: ${ceil(timeRemaining / 1000)}`, width - 24, 20);
  textAlign(CENTER, CENTER);

  textSize(56);
  fruitPositions.forEach((fruit, index) => {
    if (slicedFruits[index]) {
      const halfGap = 8;
      const halfOffset = 14;
      const context = drawingContext;

      context.save();
      context.beginPath();
      context.rect(fruit.x - 40, fruit.y - 40, 40 - halfGap, 80);
      context.clip();
      text(fruits[fruit.fruitIndex], fruit.x - halfOffset, fruit.y);
      context.restore();

      context.save();
      context.beginPath();
      context.rect(fruit.x + halfGap, fruit.y - 40, 40 - halfGap, 80);
      context.clip();
      text(fruits[fruit.fruitIndex], fruit.x + halfOffset, fruit.y);
      context.restore();
    } else {
      text(fruits[fruit.fruitIndex], fruit.x, fruit.y);
    }
  });

  drawJuiceParticles();
  fill(255);
  push();
  translate(swordX, swordY);
  rotate(isDiagonalLeg ? atan2(diagonalEndY - diagonalStartY, -width - 80) : 0);
  text('🗡️', 0, 0);
  pop();

  if (timeRemaining <= 0) {
    gameOver = true;
  }
}

function handleGameOverButton() {
  if (score >= pointsToWin) {
    level = level === maximumLevel ? 1 : level + 1;
  }
  restartGame();
}

function restartGame() {
  score = 0;
  legElapsed = 0;
  legNumber = 0;
  slicedFruits = [];
  fruitCycles = [];
  sweepDuration = getSweepDuration();
  timeRemaining = roundDuration;
  gameOver = false;
  juiceParticles.length = 0;
  retryButton.hide();
}

function getSweepDuration() {
  const scoreSpeedLevel = max(0, score - pointsBeforeAcceleration + 1);
  const scoreAdjustedDuration = max(
    minimumSweepDuration,
    initialSweepDuration - scoreSpeedLevel * speedIncreasePerFruit
  );
  return scoreAdjustedDuration / (1 + (level - 1) * speedIncreasePerLevel);
}

function drawDottedPath(startX, startY, endX, endY) {
  const dotCount = ceil(dist(startX, startY, endX, endY) / 16);
  noStroke();
  fill(255, 180);

  for (let dot = 0; dot <= dotCount; dot += 1) {
    const progress = dot / dotCount;
    circle(lerp(startX, endX, progress), lerp(startY, endY, progress), 4);
  }
}

function createJuiceBurst(fruitIndex, x, y) {
  const colors = juiceColors[fruitIndex];

  for (let i = 0; i < 32; i += 1) {
    const angle = random(TWO_PI);
    const speed = random(2.5, 8);
    const color = random(colors);
    const lifetime = random(35, 65);

    juiceParticles.push({
      x,
      y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      size: random(5, 12),
      life: lifetime,
      lifetime,
      color
    });
  }
}

function drawJuiceParticles() {
  noStroke();

  for (let i = juiceParticles.length - 1; i >= 0; i -= 1) {
    const particle = juiceParticles[i];
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.12;
    particle.vx *= 0.99;
    particle.life -= 1;

    if (particle.life <= 0) {
      juiceParticles.splice(i, 1);
      continue;
    }

    const alpha = 255 * particle.life / particle.lifetime;
    fill(particle.color[0], particle.color[1], particle.color[2], alpha);
    push();
    translate(particle.x, particle.y);
    rotate(atan2(particle.vy, particle.vx));
    ellipse(0, 0, particle.size * 1.6, particle.size * 0.75);
    pop();
  }
}
