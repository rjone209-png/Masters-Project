let woodBackground;

function setup() {
  createCanvas(640, 480);
  woodBackground = makeWood();
}

function draw() {
  image(woodBackground, 0, 0);
  homeButton();
  Menu();
}

function homeButton() {
  let startCl1 = color('#08A04B'); 
  let startCl2 = color('#004225'); let woodBackground;

function setup() {
  createCanvas(640, 480);
  woodBackground = makeWood();
}

function draw() {
  image(woodBackground, 0, 0);
  homeButton();
  MenuBT();
  levelsBT();
}

function homeButton() {
  let startCl1 = color('#08A04B'); 
  let startCl2 = color('#004225'); 
  fill(255);
  stroke(0);
  fill(startCl1);
  ellipse(320, 240, 180, 100);
  textSize(32);
  fill(startCl2);
  text("Start", 285, 252);
}
function MenuBT() {
  let menuCl1 = color('#438D80'); 
  let menuCl2 = color('#25383C'); 
  fill(255);
  stroke(0);
  fill(menuCl1);
  ellipse(60, 35, 100, 50);
  textSize(25);
  fill(menuCl2);
  text("Menu", 30, 43);
}
function levelsBT() {
  let menuCl1 = color('#87AFC7'); 
  let menuCl2 = color('#151B54'); 
  fill(255);
  stroke(0);
  fill(menuCl1);
  rect(20,420, 150, 50, 10);
  textSize(30);
  fill(menuCl2);
  text("Levels", 50, 455);
  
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
  fill(255);
  stroke(0);
  fill(startCl1);
  ellipse(320, 240, 180, 100);
  textSize(32);
  fill(startCl2);
  text("Start", 285, 252);
}
function Menu() {
  let menuCl1 = color('#87AFC7'); 
  let menuCl2 = color('#151B54'); 
  fill(255);
  stroke(0);
  fill(menuCl1);
  ellipse(60, 35, 100, 50);
  textSize(25);
  fill(menuCl2);
  text("Menu", 30, 43);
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
