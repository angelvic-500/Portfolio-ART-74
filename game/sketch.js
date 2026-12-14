var ballx = 300;
var bally = 300;
var ballSize = 40;
var score = 0;
var gameState = "START";
let img;


async function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);
  textSize(20);

  img = await loadImage("hamster.png");
  imageMode(CENTER);
} // end setup


function draw() {
  background(20, 25, 40);

  stroke(100, 255, 220);
  fill(255);

  if (gameState == "START") {
    startScreen();
  }

  if (gameState == "L1") {
    levelOne();
  }

  if (gameState == "L2") {
    levelTwo();
  }

  if (gameState == "L3") {
    levelThree();
  }

  if (gameState == "WIN") {
    winScreen();
  }

  text(("Score: " + score), width/2, 40);

} // end draw


function levelOne() {
  text("LEVEL 1: SIGNAL DETECTED", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    score = score + 1;
  }

  if (score >= 5) {
    gameState = "L2";
  }

  // electrical tracking signal
  stroke(100, 255, 220);
  strokeWeight(3);
  line(ballx, bally, mouseX, mouseY);

  image(img, ballx, bally, ballSize, ballSize);

} // end level one


function levelTwo() {
  text("LEVEL 2: SIGNAL LOST", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    score = score + 1;
  }

  if (score >= 10) {
    gameState = "L3";
  }

  image(img, ballx, bally, ballSize, ballSize);

} // end level two


function levelThree() {
  background(60, 20, 25);

  fill(255);
  text("LEVEL 3: SYSTEM OVERLOAD", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    score = score + 1;
    ballSize = ballSize - 2;
  }

  if (score >= 15) {
    gameState = "WIN";
  }

  image(img, ballx, bally, ballSize, ballSize);

} // end level three


function startScreen() {
  background(30);

  fill(255);
  textSize(32);
  text("HAMSTER.EXE", width/2, 120);

  image(img, width/2, height/2, 250, 250);

  textSize(18);
  text("WARNING: Hamster detected in the syetem.", width/2, 470);

  textSize(20);
  text("Press any key to start", width/2, 510);

  if (keyIsPressed) {
    gameState = "L1";
  }

} // end start screen


function winScreen() {
  background(20, 25, 40);

  fill(100, 255, 220);
  textSize(40);
  text("SYSTEM RESTORED", width/2, 240);

  fill(255);
  textSize(22);
  text("Hamster contained successfully.", width/2, 300);

} // end win screen