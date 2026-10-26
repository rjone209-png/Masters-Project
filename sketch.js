let woodBackground;

function setup() {
  createCanvas(640, 480);
  woodBackground = makeWood();
}

function draw() {
  image(woodBackground, 0, 0);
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