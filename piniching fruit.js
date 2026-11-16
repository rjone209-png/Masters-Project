let woodBackground;

let x, y;
let currentItem;
let itemType;

let points = 0;

let gameState = "start";

let gameStartTime;
let timeLimit = 120; // 2 minutes

let exploded = false;
let explosionTime = 0;

let spawnTime = 0;

let particles = [];

let screenShake = 0;

let oscillator;

let pinchCooldown = false;

function setup() {
  createCanvas(640, 480);

  woodBackground = makeWood();

  textAlign(CENTER, CENTER);

  userStartAudio();

  oscillator = new p5.Oscillator();
  oscillator.start();
  oscillator.amp(0);

  spawnObject();
}

function draw() {

  if (gameState === "start") {
    drawStartScreen();
    return;
  }

  if (gameState === "win") {
    drawWinScreen();
    return;
  }

  if (gameState === "lose") {
    drawLoseScreen();
    return;
  }

  if (screenShake > 0) {
    translate(
      random(-screenShake, screenShake),
      random(-screenShake, screenShake)
    );

    screenShake *= 0.9;
  }

  image(woodBackground, 0, 0);

  updateTimer();

  checkPinch();

  if (
    !exploded &&
    millis() - spawnTime > 5000
  ) {
    spawnObject();
  }

  drawObject();

  updateParticles();

  drawHUD();
}

function drawStartScreen() {

  background(25);

  fill(255);

  textSize(44);
  text(
    "PINCH BLAST",
    width / 2,
    60
  );

  textSize(20);

  text(
    "Pinch fruits to earn points\n\nAvoid bombs\n\nReach 100 points before time runs out\n\nEach fruit = +5 points\nBomb = -5 points\n\nUse TWO fingers to pinch\n\nTap anywhere to begin",
    width / 2,
    height / 2
  );
}

function drawWinScreen() {

  background(0, 160, 80);

  fill(255);

  textSize(60);
  text(
    "YOU WIN!",
    width / 2,
    height / 2 - 50
  );

  textSize(26);

  text(
    "Score: " + points,
    width / 2,
    height / 2 + 30
  );

  for (let i = 0; i < 5; i++) {
    fill(
      random(255),
      random(255),
      random(255)
    );

    circle(
      random(width),
      random(height),
      12
    );
  }
}
function drawLoseScreen() {

  background(170, 20, 20);

  fill(255);

  textSize(60);

  text(
    "TIME UP!",
    width / 2,
    height / 2 - 50
  );

  textSize(26);

  text(
    "Score: " + points,
    width / 2,
    height / 2 + 30
  );
}

function drawHUD() {

  fill(255);

  rect(0, 0, 220, 70);

  fill(0);

  textAlign(LEFT, TOP);

  textSize(18);

  text(
    "Points: " + points,
    10,
    10
  );

  let timeLeft =
    max(
      0,
      timeLimit -
      floor(
        (millis() - gameStartTime) / 1000
      )
    );

  text(
    "Time: " + timeLeft,
    10,
    35
  );

  textAlign(CENTER, CENTER);
}

function updateTimer() {

  let timeLeft =
    timeLimit -
    floor(
      (millis() - gameStartTime) / 1000
    );

  if (
    timeLeft <= 0 &&
    points < 100
  ) {

    playLoseSound();

    gameState = "lose";
  }

  if (points >= 100) {

    playWinSound();

    gameState = "win";
  }
}

function drawObject() {

  textSize(
    itemType === "bomb"
      ? 75 + sin(frameCount * 0.15) * 10
      : 70
  );

  if (exploded) {
    text(
      "💥",
      x,
      y
    );

    if (
      millis() - explosionTime > 600
    ) {
      spawnObject();
    }

    return;
  }

  text(
    currentItem,
    x,
    y
  );
}

function spawnObject() {

  let fruits = [
    "🍎",
    "🍌",
    "🍉",
    "🍓",
    "🥕",
    "🌶️",
    "🥦"
  ];

  x = random(
    80,
    width - 80
  );

  y = random(
    120,
    height - 80
  );

  let chance = random(100);

  if (chance < 20) {

    currentItem = "💣";
    itemType = "bomb";

  } else {

    currentItem =
      random(fruits);

    itemType = "fruit";
  }

  exploded = false;

  spawnTime = millis();
}

function checkPinch() {

  if (
    exploded ||
    pinchCooldown
  ) {
    return;
  }

  if (touches.length < 2) {
    return;
  }

  let finger1 = touches[0];
  let finger2 = touches[1];

  let pinchDistance = dist(
    finger1.x,
    finger1.y,
    finger2.x,
    finger2.y
  );

  let centerX =
    (finger1.x + finger2.x) / 2;

  let centerY =
    (finger1.y + finger2.y) / 2;

  let overObject =
    dist(
      centerX,
      centerY,
      x,
      y
    ) < 60;

  if (
    overObject &&
    pinchDistance < 80
  ) {

    pinchCooldown = true;

    setTimeout(() => {
      pinchCooldown = false;
    }, 400);

    if (itemType === "bomb") {

      points = max(
        0,
        points - 5
      );

      playBombSound();

    } else {

      points += 5;

      playExplosionSound();
    }

    createExplosion();

    screenShake = 12;

    exploded = true;

    explosionTime = millis();
  }
}
function createExplosion() {

  particles = [];

  for (
    let i = 0;
    i < 40;
    i++
  ) {

    particles.push(
      new Particle(
        x,
        y
      )
    );
  }
}

function updateParticles() {

  for (
    let i = particles.length - 1;
    i >= 0;
    i--
  ) {

    particles[i].update();

    particles[i].show();

    if (
      particles[i].life <= 0
    ) {
      particles.splice(
        i,
        1
      );
    }
  }
}

class Particle {

  constructor(
    x,
    y
  ) {

    this.x = x;
    this.y = y;

    this.vx =
      random(-6, 6);

    this.vy =
      random(-6, 6);

    this.life = 255;

    this.size =
      random(6, 14);
  }

  update() {

    this.x += this.vx;
    this.y += this.vy;

    this.life -= 6;
  }

  show() {

    noStroke();

    fill(
      255,
      random(120, 255),
      0,
      this.life
    );

    circle(
      this.x,
      this.y,
      this.size
    );
  }
}

function playExplosionSound() {

  oscillator.freq(300);

  oscillator.amp(
    0.4,
    0.05
  );

  oscillator.amp(
    0,
    0.25
  );
}

function playBombSound() {

  oscillator.freq(100);

  oscillator.amp(
    0.5,
    0.05
  );

  oscillator.amp(
    0,
    0.35
  );
}

function playWinSound() {

  oscillator.freq(700);

  oscillator.amp(
    0.5,
    0.05
  );

  oscillator.amp(
    0,
    0.4
  );
}

function playLoseSound() {

  oscillator.freq(80);

  oscillator.amp(
    0.5,
    0.05
  );

  oscillator.amp(
    0,
    0.6
  );
}

function mousePressed() {

  if (
    gameState === "start"
  ) {

    userStartAudio();

    gameState = "playing";

    gameStartTime =
      millis();
  }
}

function touchStarted() {

  if (
    gameState === "start"
  ) {

    userStartAudio();

    gameState = "playing";

    gameStartTime =
      millis();
  }

  return false;
}

function makeWood() {

  const wood =
    createGraphics(
      width,
      height
    );

  for (
    let boardY = 0;
    boardY < height;
    boardY += 80
  ) {

    wood.noStroke();

    wood.fill(
      boardY % 160 === 0
        ? "#b77b49"
        : "#a76b3c"
    );

    wood.rect(
      0,
      boardY,
      width,
      80
    );

    wood.noFill();

    wood.stroke(
      105,
      57,
      25,
      70
    );

    for (
      let grain = 10;
      grain < 80;
      grain += 10
    ) {

      wood.beginShape();

      for (
        let px = 0;
        px <= width;
        px += 10
      ) {

        let wave =
          sin(
            px * 0.02 +
            grain +
            boardY
          ) * 3;

        wood.vertex(
          px,
          boardY +
          grain +
          wave
        );
      }

      wood.endShape();
    }

    wood.stroke("#6e4225");

    wood.strokeWeight(3);

    wood.line(
      0,
      boardY,
      width,
      boardY
    );
  }

  return wood;
}
// I used copilot to help fix some bugs and issues, I wrote the code and worked through it, then if I could not get it I asked it what I was doing wrong and it helped fix it for me. As well as find a few codes that I was having trouble implemnting.
