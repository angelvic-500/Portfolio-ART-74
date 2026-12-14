let robot;
let mode = "HOME";

let oaklandImg;
let musicImg;
let mkImg;
let ghoyImg;
let engineeringImg;


async function setup() {
  createCanvas(600, 600, WEBGL);

  robot = await loadModel("robot.obj");

  oaklandImg = await loadImage("oakland.jpg");
  musicImg = await loadImage("ptv.jpg");
  mkImg = await loadImage("mk_11_games.jpg");
  ghoyImg = await loadImage("ghoy.jpg");
  engineeringImg = await loadImage("engineering.jpg");

} // end setup


function draw() {

  // HOME
  if (mode == "HOME") {
    background(20, 25, 40);
  }


  // OAKLAND
  if (mode == "OAKLAND") {
    drawBackground(oaklandImg);
  }


  // MUSIC
  if (mode == "MUSIC") {
    drawBackground(musicImg);
  }


  // GAMES
  if (mode == "GAMES") {

    // switch between Mortal Kombat and Ghost of Yotei
    if (floor(frameCount / 180) % 2 == 0) {
      drawBackground(mkImg);
    } else {
      drawBackground(ghoyImg);
    }

  }


  // ENGINEERING
  if (mode == "ENGINEERING") {
    drawBackground(engineeringImg);
  }


  // lighting
  ambientLight(170);
  directionalLight(255, 255, 255, 0, 0, -1);


  // robot
  push();

  rotateX(PI);
  scale(5);

  specularMaterial(100, 255, 220);
  shininess(50);

  model(robot);

  pop();


  // rotate robot with mouse
  orbitControl();

} // end draw



function drawBackground(img) {

  push();

  // move image behind robot
  translate(0, 0, -300);

  // background image
  imageMode(CENTER);
  image(img, 0, 0, 600, 600);

  pop();

} // end background



function changeMode(newMode) {

  mode = newMode;

  document.getElementById("identity-text").innerHTML = newMode;

} // end change mode