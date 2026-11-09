let woodBackground;
let x, y;
let choice;
let exploded = false;
let spawnTime;
let points = 0;

function setup() {
  createCanvas(640, 480);
  woodBackground = makeWood();


  textSize(60);

  spawnFruit();
}

function draw() {
  image(woodBackground, 0, 0);


  checkPinch();

  // Respawn after 5 seconds
  if (!exploded && millis() - spawnTime > 5000) {
    spawnFruit();
  }

  // Draw fruit or explosion
  textSize(60);

  if (exploded) {
    text("💥", x, y);
  } else {
    text(choice, x, y);
  }

  fill(255);
  rect(0, 0, 200, 60);
  
  fill(0);
  textAlign(LEFT, TOP);
  textSize(18);
  text("Points: " + points, 10, 10);
  
  textAlign(CENTER, CENTER);
}


function spawnFruit() {
  let icons = ["🌶️", "🥦", "🥕"];

  x = random(60, width - 60);
  y = random(150, height - 60);

  choice = random(icons);

  exploded = false;
  spawnTime = millis();
}

  

function checkPinch() {

  if (touches.length < 2) {
    return;
  }

  if (exploded) {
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

  // midpoint between fingers
  let centerX = (finger1.x + finger2.x) / 2;
  let centerY = (finger1.y + finger2.y) / 2;

  // midpoint over fruit
  let overFruit = dist(centerX, centerY, x, y) < 60;

  if (overFruit && pinchDistance < 80) {

    exploded = true;
    points += 5;

    setTimeout(() => {
      spawnFruit();
    }, 500);
  }

  
  
}
//function gameEnd();
  //if (points == 100);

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
        const wave = sin(x * 0.02 + grainY + y) * 3;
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
