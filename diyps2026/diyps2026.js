var img;
var initials ='av'; // your initials
var choice = '1'; // starting choice, so it is not empty
var screenbg = '#111827'; // off white background
var lastscreenshot=61; // last screenshot never taken

function preload() {
// preload() runs once, it may make you wait
//  img = loadImage('cat.jpg');  // cat.jpg needs to be next to this .js file
// you can link to an image on your github account
  img = loadImage('https://dma-git.github.io/images/74.png');
}

function setup() {
createCanvas(600, 600);  // canvas size
background(screenbg);   // use our background screen color

}

function draw() {
  if (keyIsPressed) {
    choice = key; // set choice to the key that was pressed
    clear_print(); // check to see if it is clear screen or save image
  }
  if (mouseIsPressed){
    newkeyChoice(choice);  // if the mouse is pressed call newkeyChoice
  }
}

function newkeyChoice(toolChoice) { //toolchoice is the key that was pressed
  // the key mapping if statements that you can change to do anything you want.
  // just make sure each key option has the a stroke or fill and then what type of 
  // graphic function

 if (toolChoice == '1' ) {  // first tool

    stroke(0, 225, 200);
    strokeWeight(2);
    line(mouseX, mouseY, pmouseX, pmouseY);
    
  } else if (toolChoice == '2') { // neon power cable

    // thick blue outer cable
    stroke(0, 100, 255);
    strokeWeight(18);
    line(mouseX, mouseY, pmouseX, pmouseY);

    // bright center
    stroke(150, 230, 255);
    strokeWeight(6);
    line(mouseX, mouseY, pmouseX, pmouseY);

    strokeWeight(1);
  } else if (toolChoice == '3') { // copper wire

    stroke(184, 92, 35);
    strokeWeight(3);
    line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == '4') { // glowing circuit nodes

    noStroke();

    // outer glow
    fill(0, 255, 200, 70);
    circle(mouseX, mouseY, 32);

    // main node
    fill(0, 255, 200);
    circle(mouseX, mouseY, 18);

    // bright center
    fill(220, 255, 250);
    circle(mouseX, mouseY, 7);
  } else if (toolChoice == '5') { // electric spark brush

    stroke(255, 230, 80);
    strokeWeight(2);

    // random electric sparks around the mouse
    line(
      mouseX,
      mouseY,
      mouseX + random(-25, 25),
      mouseY + random(-25, 25)
    );

    line(
      mouseX,
      mouseY,
      mouseX + random(-15, 15),
      mouseY + random(-15, 15)
    );
  } else if (toolChoice == '6') { // PCB trace

    // circuit-board trace
    stroke(255, 190, 60);
    strokeWeight(4);
    line(mouseX, mouseY, pmouseX, pmouseY);

    // small connection pad
    noStroke();
    fill(255, 215, 100);
    circle(mouseX, mouseY, 8);
  } else if (toolChoice == '7') { // LED component

    // LED glow
    noStroke();
    fill(255, 70, 70, 70);
    circle(mouseX, mouseY, 36);

    // LED body
    fill(255, 60, 60);
    circle(mouseX, mouseY, 20);

    // LED highlight
    fill(255, 220, 220);
    circle(mouseX - 4, mouseY - 4, 6);

    // LED legs
    stroke(180);
    strokeWeight(2);
    line(mouseX - 5, mouseY + 10, mouseX - 5, mouseY + 25);
    line(mouseX + 5, mouseY + 10, mouseX + 5, mouseY + 25);
  } else if (toolChoice == '8') { // rainbow bubble brush

    noStroke();

    // random colorful bubble
    fill(
      random(100, 255),
      random(100, 255),
      random(100, 255),
      180
    );

    circle(
      mouseX,
      mouseY,
      random(10, 35)
    );
  } else if (toolChoice == '9') { // chaos brush

    noStroke();

    // random color
    fill(
      random(255),
      random(255),
      random(255),
      random(120, 255)
    );

    // random shape
    if (random(1) < 0.5) {
      circle(
        mouseX,
        mouseY,
        random(10, 60)
      );
    } else {
      rect(
        mouseX,
        mouseY,
        random(10, 60),
        random(10, 60)
      );
    }
  } else if (toolChoice == '0') {
    stroke(0, 0);
    fill(random(255), random(255), random(255), random(255));
    rect(mouseX, mouseY, 200, 150);
  } else if (toolChoice == 'g' || toolChoice == 'G') { // g places the image we pre-loaded
    image(img, mouseX, mouseY, 50, 50);
    
  }
 }
 
function testbox(r, g, b) {
// this is a test function that will show you how you can put your own functions into the sketch
  x = mouseX;
  y = mouseY;
  fill(r, g, b);
  rect(x-50, y-50, 100, 100);

}

function clear_print() {
// this will do one of two things, x clears the screen by resetting the background
// p calls the routine saveme, which saves a copy of the screen
  if (key == 'x' || key == 'X') {
    background(screenbg); // set the screen back to the background color
  } else if (key == 'p' || key == 'P') {
     saveme();  // call saveme which saves an image of the screen
  }
}

function saveme(){
    //this will save the name as the intials, date, time and a millis counting number.
    // it will always be larger in value then the last one.
  filename=initials+day() + hour() + minute() +second();
  if (second()!=lastscreenshot) { // don't take a screenshot if you just took one
    saveCanvas(filename, 'jpg');
    key="";
  }
  lastscreenshot=second(); // set this to the current second so no more than one per second
  
}
