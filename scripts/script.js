//basic background colour
let bgColor = [26, 19, 112];

//Names that are displayed on the screen when a player touches the floor
//Make sure the right player is connect to the Makey Makey keyboard 
// if we decide to use colours for the players identification
let playerNames = ["1", "2", "3", "4"];

//Variables to make sure that the player names only show up on screen for a certain duration
let activePlayer = "";
let flashDuration = 2000; // Duration in milliseconds
let flashStart = 0;
let isFlashing = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(bgColor);


  // this if statement checks if the time between the player touching the floor and the duration of the flash has exceeded the total flash time
  //if not than it show the players name
  if (isFlashing && millis() - flashStart < flashDuration) {
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(100);
    text(activePlayer, width / 2, height / 2);
  } else {
    // resets everything here after the player touches the floor
    isFlashing = false;
    bgColor = [26, 19, 112];
  }
}

function keyPressed() {
  if (keyCode == UP_ARROW) {
    bgColor = [247, 0, 0];
    activePlayer = playerNames[0];
    isFlashing = true;
    flashStart = millis();
  }

  if (keyCode == DOWN_ARROW) {
    bgColor = [247, 0, 0];
    activePlayer = playerNames[1];
    isFlashing = true;
    flashStart = millis();
  }

  if (keyCode == RIGHT_ARROW) {
    bgColor = [247, 0, 0];
    activePlayer = playerNames[2];
    isFlashing = true;
    flashStart = millis();
  }

  if (keyCode == LEFT_ARROW) {
    bgColor = [247, 0, 0];
    activePlayer = playerNames[3];
    isFlashing = true;
    flashStart = millis();
  }
}
