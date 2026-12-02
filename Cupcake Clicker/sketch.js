let myImage;
let backBtnSize = 50;

// Virtual game resolution
const BASE_W = 640;
const BASE_H = 360;

// Score Board variables
let clickPoints = 2000;
let clickTime = -1000;

// Point Multiplier Variables
let pointUpgradeMultiplier = 2;
let totalPointsToAdd = 1;
let upgradeBoxClicked = false;
let upgradeBoxClickTime = 0;
let upgradeBoxScale = 1;
let pointMultiplierCost = 50;

// Auto Clicker Variables
let autoClickerAmount = 1;
let autoClickerCost = 100;
let autoClickerMultiplier = 2;
let upgradeBox1Clicked = false;
let upgradeBox1ClickTime = 0;
let upgradeBox1Scale = 1;
let lastAutoClickTime = 0;
let autoClickerActive = false;

// Flying Cupcake Event Variables
let flyingCupcakeCost = 1000;
let flyingCupcakeActive = false;
let flyingCupcakes = [];
let flyingCupcakeBoxClicked = false;
let flyingCupcakeBoxClickTime = 0;
let flyingCupcakeBoxScale = 1;

// Feedback variables
let niceUpgradeFeedbackStartTime = -2000;
let showNiceUpgradeFeedback = false;
let showGreatClickingFeedback = false;
let greatClickingFeedbackStartTime = 0;
let cupcakeClicks = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
  background(235, 222, 52);

  // Load Cupcake Sprite
  myImage = await loadImage("cupcake.png");

  // Feedback Variables
  niceUpgradeFeedbackStartTime = millis();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function mousePressed() {

  // 1. Back button click
  if (
    mouseX > 20 &&
    mouseX < 20 + backBtnSize &&
    mouseY > 20 &&
    mouseY < 20 + backBtnSize
  ) {
    window.location.href = "../(a)Home Page/index.html";
    return;
  }

  // Convert screen coordinates into 640x360 game coordinates
  let scaledX = mouseX / (width / BASE_W);
  let scaledY = mouseY / (height / BASE_H);

  // Check if a falling cupcake was clicked FIRST
  if (flyingCupcakeActive) {
    for (let i = 0; i < flyingCupcakes.length; i++) {

      let cupcake = flyingCupcakes[i];

      if (
        !cupcake.clicked &&
        scaledX >= cupcake.x - cupcake.size / 2 &&
        scaledX <= cupcake.x + cupcake.size / 2 &&
        scaledY >= cupcake.y - cupcake.size / 2 &&
        scaledY <= cupcake.y + cupcake.size / 2
      ) {

        cupcake.clicked = true;

        // Add 1/5 of current points, rounded to nearest whole number
        let cupcakeReward = Math.round(clickPoints * 4 / 5);

        clickPoints = clickPoints + cupcakeReward;

        // Keep score a whole number
        clickPoints = Math.round(clickPoints);

        break;
      }
    }
  }

  // Check if main cupcake was clicked
  if (
    scaledX >= 210 &&
    scaledX <= 360 &&
    scaledY >= 70 &&
    scaledY <= 220
  ) {
    clickPoints = clickPoints + totalPointsToAdd;
    clickTime = millis();

    // Record cupcake click time
    cupcakeClicks.push(millis());
  }

  // Check if Multiply Points upgrade box was clicked
  if (
    scaledX >= 550 &&
    scaledX <= 570 &&
    scaledY >= 85 &&
    scaledY <= 105 &&
    clickPoints >= pointMultiplierCost
  ) {
    upgradeBoxClicked = true;
    upgradeBoxClickTime = millis();
    upgradeBoxScale = 1.4;

    totalPointsToAdd = totalPointsToAdd * pointUpgradeMultiplier;
    pointUpgradeMultiplier = pointUpgradeMultiplier + 1;

    clickPoints = clickPoints - pointMultiplierCost;
    pointMultiplierCost = pointMultiplierCost * 3;

    niceUpgradeFeedbackStartTime = millis();
    showNiceUpgradeFeedback = true;
  }

  // Check if Auto Click Upgrade was clicked
  if (
    scaledX >= 573 &&
    scaledX <= 593 &&
    scaledY >= 168 &&
    scaledY <= 188 &&
    clickPoints >= autoClickerCost
  ) {
    upgradeBox1Clicked = true;
    upgradeBox1ClickTime = millis();
    upgradeBox1Scale = 1.3;

    autoClickerAmount = autoClickerAmount + 1;

    clickPoints = clickPoints - autoClickerCost;
    autoClickerCost = autoClickerCost * 2;

    autoClickerActive = true;
    lastAutoClickTime = millis();

    niceUpgradeFeedbackStartTime = millis();
    showNiceUpgradeFeedback = true;
  }

  // Check if Flying Cupcake Event upgrade was clicked
  if (
    scaledX >= 573 &&
    scaledX <= 593 &&
    scaledY >= 251 &&
    scaledY <= 271 &&
    clickPoints >= flyingCupcakeCost &&
    !flyingCupcakeActive
  ) {
    flyingCupcakeBoxClicked = true;
    flyingCupcakeBoxClickTime = millis();
    flyingCupcakeBoxScale = 1.3;

    // Pay for upgrade
    clickPoints = clickPoints - flyingCupcakeCost;

    // Double the next purchase price
    flyingCupcakeCost = flyingCupcakeCost * 2;

    // Start event
    flyingCupcakeActive = true;

    // Create 5 falling cupcakes
    flyingCupcakes = [];

    for (let i = 0; i < 5; i++) {
      flyingCupcakes.push({
        x: random(40, 600),
        y: random(-250, -50),
        speed: random(2, 3.2),
        angle: random(0, TWO_PI),
        spin: random(-0.025, 0.025),
        size: 50,
        clicked: false
      });
    }

    niceUpgradeFeedbackStartTime = millis();
    showNiceUpgradeFeedback = true;
  }
}

function draw() {
  background(235, 222, 52);

  push();
  scale(width / BASE_W, height / BASE_H);

  // Upgrade Box
  fill(50, 200, 30);
  rect(420, 55, 180, 275);

  // Upgrade Box Text
  fill(0);
  textSize(24);
  text("Upgrade Box", 439, 40);

  // Score Box Text
  fill(0);
  textSize(24);
  text("Points Scored!", 60, 265);

  fill(235, 222, 52);
  rect(50, 280, 180, 60);

  // Display current score
  fill(0);
  textSize(20);
  text(Math.round(clickPoints), 55, 285, 120, 45);

  // Main Cupcake animation
  if (myImage) {
    imageMode(CORNER);

    if (millis() - clickTime < 50) {
      image(myImage, 200, 60, 170, 170);
    } else {
      image(myImage, 210, 70, 150, 150);
    }
  }

  // Multiply points upgrade text
  fill(0);
  textSize(15);
  text(
    pointUpgradeMultiplier + "x Points (" + pointMultiplierCost + ") -",
    430,
    88,
    110,
    30
  );

  // Multiply Points upgrade box
  if (upgradeBoxClicked && millis() - upgradeBoxClickTime < 2000) {
    fill(255, 150, 0);
  } else {
    fill(33, 162, 194);
    upgradeBoxClicked = false;
  }

  rect(
    560 - (20 * upgradeBoxScale) / 2,
    95 - (20 * upgradeBoxScale) / 2,
    20 * upgradeBoxScale,
    20 * upgradeBoxScale
  );

  if (upgradeBoxScale > 1) {
    upgradeBoxScale = max(1, upgradeBoxScale - 0.03);
  }

  // Auto Clicker text and box
  fill(0);
  textSize(15);
  text("+ " + autoClickerAmount + " click per second", 430, 163, 180, 30);
  text("(" + autoClickerCost + ")", 480, 179, 180, 30);
  text("-", 561, 170, 180, 30);

  // Auto Clicker upgrade box
  if (upgradeBox1Clicked && millis() - upgradeBox1ClickTime < 2000) {
    fill(255, 150, 0);
  } else {
    fill(33, 162, 194);
    upgradeBox1Clicked = false;
  }

  rect(
    583 - (20 * upgradeBox1Scale) / 2,
    178 - (20 * upgradeBox1Scale) / 2,
    20 * upgradeBox1Scale,
    20 * upgradeBox1Scale
  );

  if (upgradeBox1Scale > 1) {
    upgradeBox1Scale = max(1, upgradeBox1Scale - 0.03);
  }

  // Flying Cupcake Event text
  fill(0);

  let flyingCupcakeText = "Flying Cupcakes (" + flyingCupcakeCost + ") -";

  textSize(15);

  // Automatically fit text inside the available space
  let flyingCupcakeTextSize = min(
    15,
    145 / textWidth(flyingCupcakeText) * 15
  );

  textSize(flyingCupcakeTextSize);

  text(
    flyingCupcakeText,
    430,
    246,
    145,
    30
  );

  // Flying Cupcake Event upgrade box
  if (
    flyingCupcakeBoxClicked &&
    millis() - flyingCupcakeBoxClickTime < 2000
  ) {
    fill(255, 150, 0);
  } else {
    fill(33, 162, 194);
    flyingCupcakeBoxClicked = false;
  }

  rect(
    583 - (20 * flyingCupcakeBoxScale) / 2,
    261 - (20 * flyingCupcakeBoxScale) / 2,
    20 * flyingCupcakeBoxScale,
    20 * flyingCupcakeBoxScale
  );

  if (flyingCupcakeBoxScale > 1) {
    flyingCupcakeBoxScale = max(1, flyingCupcakeBoxScale - 0.03);
  }

  // Auto Clicker timer
  if (autoClickerActive && millis() - lastAutoClickTime >= 1000) {
    clickPoints = clickPoints + (autoClickerAmount - 1);
    clickPoints = Math.round(clickPoints);
    lastAutoClickTime = millis();
  }

  // Remove clicks older than 5 seconds
  cupcakeClicks = cupcakeClicks.filter(time => millis() - time <= 5000);

  // Check if cupcake was clicked 10 or more times
  if (cupcakeClicks.length >= 10 && !showGreatClickingFeedback) {
    showGreatClickingFeedback = true;
    greatClickingFeedbackStartTime = millis();
    cupcakeClicks = [];
  }

  // Flying Cupcake Event
  if (flyingCupcakeActive) {

    for (let i = 0; i < flyingCupcakes.length; i++) {

      let cupcake = flyingCupcakes[i];

      if (!cupcake.clicked) {

        // Move cupcake downward
        cupcake.y = cupcake.y + cupcake.speed;

        // Slowly rotate cupcake
        cupcake.angle = cupcake.angle + cupcake.spin;

        // Draw cupcake spinning
        push();

        translate(cupcake.x, cupcake.y);
        rotate(cupcake.angle);

        if (myImage) {
          imageMode(CENTER);
          image(
            myImage,
            0,
            0,
            cupcake.size,
            cupcake.size
          );
        }

        pop();
      }
    }

    // Remove clicked cupcakes and cupcakes that fell off screen
    flyingCupcakes = flyingCupcakes.filter(cupcake =>
      !cupcake.clicked && cupcake.y < BASE_H + 60
    );

    // End event when all 5 cupcakes are clicked or missed
    if (flyingCupcakes.length === 0) {
      flyingCupcakeActive = false;
    }
  }

  // Feedback
  niceUpgradeFeedback();
  greatClickingFeedback();

  pop();

  // Draw Back Button
  drawBackButton();
}

function niceUpgradeFeedback() {
  if (
    showNiceUpgradeFeedback &&
    millis() - niceUpgradeFeedbackStartTime < 1500
  ) {
    fill(21, 230, 21);
    push();
    stroke(0, 0, 0);
    textSize(24);
    text("Nice Upgrade!", 50, 80, 200, 200);
    pop();
  } else {
    showNiceUpgradeFeedback = false;
  }
}

function greatClickingFeedback() {
  if (
    showGreatClickingFeedback &&
    millis() - greatClickingFeedbackStartTime < 1500
  ) {
    fill(21, 230, 21);
    push();
    stroke(0, 0, 0);
    textSize(24);
    text("Great Clicking!", 50, 120, 200, 200);
    pop();
  } else {
    showGreatClickingFeedback = false;
  }
}

function drawBackButton() {
  push();
  rectMode(CORNER);

  let isHover =
    mouseX > 20 &&
    mouseX < 20 + backBtnSize &&
    mouseY > 20 &&
    mouseY < 20 + backBtnSize;

  fill(isHover ? 185 : 255);
  stroke(0);
  strokeWeight(2);
  rect(20, 20, backBtnSize, backBtnSize, 10);

  // Left Arrow Icon
  stroke(0);
  strokeWeight(3);
  noFill();
  line(45, 45, 30, 45);
  line(30, 45, 38, 37);
  line(30, 45, 38, 53);

  pop();
}

