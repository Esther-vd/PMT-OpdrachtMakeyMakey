//basic background colour
const baseBgColour = [26, 19, 112];
let bgColor = baseBgColour;

//Names that are displayed on the screen when a player touches the floor
//Make sure the right player is connect to the Makey Makey keyboard
// if we decide to use colours for the players identification
let playerNames = ["1", "2", "3", "4"];

//Variables to make sure that the player names only show up on screen for a certain duration
let activePlayer = "";
let flashDuration = 2000; // Duration in milliseconds
let flashStart = 0;
let isFlashing = false;

//Variables for the fire
let flameHeight = 200;
let flameSpeed = 1;
let pixelSize = 8;

let emberCount = 60;
let embers = [];

//Variables to style the text
let retroFont;
let playerTextSize = 48;
let messageTextSize = 24;
let messageColor = "#fafafa";
let outlineColor = "#000000";

let flameColors = [
  "#B51D08", // Dark red
  "#FF2200", // Red
  "#FF4500", // Red-orange
  "#FF7700", // Orange
  "#FFAA00", // Light orange
  "#FFCC00", // Yellow
  "#FFEE55", // Bright yellow
];

//Reload sounds and fonts
function preload() {
  retroFont = loadFont("./fonts/PressStart2P-Regular.ttf");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  //Draw the background first so it doesn't cover any of the other elements
  background(bgColor);
  
  // this if statement checks if the time between the player touching the floor and the duration of the flash has exceeded the total flash time
  //if not than it show the players name
  if (isFlashing && millis() - flashStart < flashDuration) {
    drawPlayerMessage();
  } else {
    // resets everything here after the player touches the floor
    isFlashing = false;
    bgColor = baseBgColour;
  }
  drawFire();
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

//function for drawing the player touched the floor message
function drawPlayerMessage() {
  push();

  textFont(retroFont);
  textAlign(CENTER, CENTER);

  let playerMessage = "PLAYER " + activePlayer;
  let warningMessage = "HAS TOUCHED\nTHE FLOOR!";

  let x = width / 2;
  let y = height * 0.4;

  // Black outline
  stroke(outlineColor);
  strokeWeight(6);
  strokeJoin(MITER);

  // Hard retro drop shadow
  fill("#661100");

  textSize(playerTextSize);
  text(playerMessage, x + 5, y + 5);

  textSize(messageTextSize);
  textLeading(messageTextSize * 1.5);
  text(warningMessage, x + 5, y + 75);

  // Main player name
  fill(messageColor);
  textSize(playerTextSize);
  text(playerMessage, x, y);

  // Warning message
  fill("#FFFFFF");
  textSize(messageTextSize);
  text(warningMessage, x, y + 70);

  pop();
}

//function that creates the fire at the bottom
function drawFire() {
  push();
  noStroke();
  rectMode(CORNER);

  let t = (millis() / 1000) * flameSpeed;

  // Draw pixelated flames
  for (let x = 0; x < width; x += pixelSize) {
    // Calculate the height of each flame
    let wave = noise(x * 0.015, t);
    let flicker = noise(x * 0.04, t * 2);

    let h = flameHeight * pow(wave, 2) * 2;
    h += flicker * 30;

    // Draw individual fire pixels
    for (let y = 0; y < h; y += pixelSize) {
      let heat = 1 - y / h;

      // Add variation to the pixel colours
      heat += noise(x * 0.1, y * 0.1, t * 3) * 0.3;
      heat -= 0.15;

      let colorIndex = floor(heat * flameColors.length);

      colorIndex = constrain(colorIndex, 0, flameColors.length - 1);

      fill(flameColors[colorIndex]);

      rect(x, height - y - pixelSize, pixelSize, pixelSize);
    }
  }

  // Generate floating pixel embers
  while (embers.length < emberCount) {
    embers.push({
      x: random(width),
      y: height,
      speed: random(0.5, 2.5),
      size: random(2, 6),
      life: 255,
    });
  }

  // Animate the embers
  for (let i = embers.length - 1; i >= 0; i--) {
    let e = embers[i];

    e.y -= e.speed;
    e.x += sin(t + i) * 0.5;
    e.life -= 2;

    fill(255, 60 + e.life * 0.5, 0, e.life);

    // Snap embers to the pixel grid
    rect(
      floor(e.x / pixelSize) * pixelSize,
      floor(e.y / pixelSize) * pixelSize,
      e.size,
      e.size,
    );

    if (e.life <= 0 || e.y < 0) {
      embers.splice(i, 1);
    }
  }

  pop();
}
