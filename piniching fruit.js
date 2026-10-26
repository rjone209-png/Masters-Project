
// emoji movment variable
let postion = 50;

function setup() {
  //creates a canvas 600 pixels wide
  //and 400 pixels high
  createCanvas(600, 400);
 
}
function draw() {
//bar background
  background(145, 106, 135);
  strokeWeight(20); //large outline    

//bottom half background
  stroke(0);//black outline
  strokeWeight(1);//outline thickness
  fill(245, 106, 90);
  rect(0, 50, 800, 400);

  
//emojis
  textSize(75)
  //emoji movment
  frameRate(1
    
  );
  
  let x = random(600); 
  let y= random (400);
  let icons = ['🌶️', '🥦', '🥕'];
  let choice = random(icons);
  text(choice, x, y);

  //postion = frameCount % width

  
}