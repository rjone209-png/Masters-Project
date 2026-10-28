let woodBackground;
let x, y;
let choice;
let exploded = false;
let spawnTime;

function setup() {
  createCanvas(640, 480);
  woodBackground = makeWood();
  textSize(50);

  spawnFruit();
}

function draw() {
  image(woodBackground, 0, 0);

  // Fruit disappears after 3 seconds if not clicked
  if (!exploded && millis() - spawnTime > 3000) {
    spawnFruit();
  }

  if (exploded) {
    text("💥", x, y);
  } else {
    text(choice, x, y);
  }
}

function spawnFruit() {
  let icons = ["🌶️", "🥦", "🥕"];

  x = random(40, width - 40);
  y = random(125, height - 40);

  choice = random(icons);
  exploded = false;
  spawnTime = millis();
}

function mousePressed() {
  if (!exploded && dist(mouseX, mouseY, x, y) < 40) {

    exploded = true;

    // Show explosion for half a second
    setTimeout(() => {
      spawnFruit();
    }, 500);
  }
}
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

  //if (mouseIsPressed === ) {
    
    
  

  //postion = frameCount % width

  
