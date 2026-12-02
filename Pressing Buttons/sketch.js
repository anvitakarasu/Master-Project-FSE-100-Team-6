let btn1;
let btn2; 
let btn3;

let btn4; 
let btn5; 
let btn6; 
let btn7; 
let btn8;

let btn9;
let btn10;
let btn11;
let btn12;
let btn13;
let btn14; 
 
let pressedA = false;
let pressedB = false;
let pressedC = false; 
let pressedD = false;
let pressedE = false;
let pressedF = false; 
let pressedG = false;
let pressedH = false; 
let pressedI = false;
let pressedJ = false;
let pressedK = false;
let pressedL = false;
let pressedM = false;
let pressedN = false; 

let stars = [];
let moreColorStars = [];
let goldStars = [];

let timeLimit = 10;
let timeRemaining = 10; 
let gameOver = false;
let gameWon = false; 

let round = 1; 
let nextRoundBtn; 
let thirdRoundBtn; 
let tryAgainBtn; 
let backBtn;

function setup() { 
  createCanvas(windowWidth, windowHeight);
  
  btn1 = createButton('Press A');
  btn1.position(60, 200);
  btn1.size(150, 50);
  btn1.style('font-family', 'Courier New');
  btn1.style('font-size', '18px');
  btn1.style('background-color', '#FFd700');

  btn2 = createButton('Press B');
  btn2.position(220, 200);
  btn2.size(150, 50);
  btn2.style('font-family', 'Courier New');
  btn2.style('font-size', '18px');
  btn2.style('background-color', '#FFd700');

  btn3 = createButton('Press C');
  btn3.position(380, 200);
  btn3.size(150, 50);
  btn3.style('font-family', 'Courier New');
  btn3.style('font-size', '18px');
  btn3.style('background-color', '#FFd700');

  btn4 = createButton('Press D');
  btn4.position(60, 140);
  btn4.size(150, 50);
  btn4.style('font-family', 'Courier New');
  btn4.style('font-size', '18px');
  btn4.style('background-color', '#FFd700');
  btn4.hide();

  btn5 = createButton('Press E');
  btn5.position(220, 140);
  btn5.size(150, 50);
  btn5.style('font-family', 'Courier New');
  btn5.style('font-size', '18px');
  btn5.style('background-color', '#FFd700');
  btn5.hide();

  btn6 = createButton('Press F'); 
  btn6.position(380, 140); 
  btn6.size(150, 50);
  btn6.style('font-family', 'Courier New');
  btn6.style('font-size', '18px');
  btn6.style('background-color', '#FFd700');
  btn6.hide();

  btn7 = createButton('Press G');
  btn7.position(160, 200);
  btn7.size(150, 50);
  btn7.style('font-family', 'Courier New');
  btn7.style('font-size', '18px');
  btn7.style('background-color', '#FFd700');
  btn7.hide();

  btn8 = createButton('Press H');
  btn8.position(320, 200);
  btn8.size(150, 50);
  btn8.style('font-family', 'Courier New');
  btn8.style('font-size', '18px');
  btn8.style('background-color', '#ffd700'); 
  btn8.hide();

  btn9 = createButton('Press I');
  btn9.position(60, 140);
  btn9.size(150, 50);
  btn9.style('font-family', 'Courier New');
  btn9.style('font-size', '18px');
  btn9.style('background-color', '#ffd700');
  btn9.hide(); 

  btn10 = createButton('Press J');
  btn10.position(220, 140);
  btn10.size(150, 50);
  btn10.style('font-family', 'Courier New');
  btn10.style('font-size', '18px');
  btn10.style('background-color', '#ffd700');
  btn10.hide(); 

  btn11 = createButton('Press K');
  btn11.position(380, 140);
  btn11.size(150, 50);
  btn11.style('font-family', 'Courier New');
  btn11.style('font-size', '18px');
  btn11.style('background-color', '#ffd700');
  btn11.hide(); 

  btn12 = createButton('Press L');
  btn12.position(60, 200);
  btn12.size(150, 50);
  btn12.style('font-family', 'Courier New');
  btn12.style('font-size', '18px');
  btn12.style('background-color', '#ffd700');
  btn12.hide(); 

  btn13 = createButton('Press M');
  btn13.position(220, 200);
  btn13.size(150, 50);
  btn13.style('font-family', 'Courier New');
  btn13.style('font-size', '18px');
  btn13.style('background-color', '#ffd700');
  btn13.hide(); 

  btn14 = createButton('Press N');
  btn14.position(380, 200);
  btn14.size(150, 50);
  btn14.style('font-family', 'Courier New');
  btn14.style('font-size', '18px');
  btn14.style('background-color', '#ffd700');
  btn14.hide(); 
  
  nextRoundBtn = createButton("Next Round");
  nextRoundBtn.position(200, 350);
  nextRoundBtn.size(160, 50); 
  nextRoundBtn.style('font-size', '18px');
  nextRoundBtn.mousePressed(startRound2);
  nextRoundBtn.hide(); 

  tryAgainBtn = createButton("Try Again"); 
  tryAgainBtn.position(200, 350); 
  tryAgainBtn.size(160, 50);
  tryAgainBtn.style('font-size', '18px'); 
  tryAgainBtn.mousePressed(restartCurrentRound); 
  tryAgainBtn.hide(); 

  thirdRoundBtn = createButton("Final Round");
  thirdRoundBtn.position(200, 350);
  thirdRoundBtn.size(160, 50);
  thirdRoundBtn.style('font-size', '18px');
  thirdRoundBtn.mousePressed(startRound3);
  thirdRoundBtn.hide(); 

  // Aesthetic rounded arrow button that goes to the homepage
  backBtn = createButton("←");
  backBtn.position(20, 20);
  backBtn.size(45, 45);
  backBtn.style('font-family', 'Courier New');
  backBtn.style('font-size', '20px');
  backBtn.style('font-weight', 'bold');
  backBtn.style('border-radius', '50%');
  backBtn.style('border', 'none');
  backBtn.style('background-color', '#ffffff');
  backBtn.style('box-shadow', '0 4px 8px rgba(0, 0, 0, 0.15)');
  backBtn.style('cursor', 'pointer');
  backBtn.mousePressed(goToHomepage);
}

function goToHomepage() {
  window.location.href = "../(a)Home Page/index.html";
}

function draw() {
  if (round === 1) {
    playRound1();
  } 
  else if (round === 2) {
    playRound2();
  } 
  else if (round === 3) {
    playRound3();
  }
}

function playRound1() {
  background(135, 206, 235);

  if ((!gameOver) && (!gameWon)) {
    timeRemaining -= deltaTime / 1000;
    if (timeRemaining <= 0) {
      timeRemaining = 0; 
      gameOver = true;
      handleLoss(); 
    }
  }

  textAlign(CENTER, TOP);
  fill(0);
  noStroke();
  textFont('Courier New');
  textStyle(NORMAL);
  textSize(30);

  if (pressedA && pressedB && pressedC && !gameOver) {
    gameWon = true; 
    nextRoundBtn.show(); 
  }

  if (gameOver && !gameWon) {
    fill(255, 0, 0);
    text("Time's up, You lose!", width / 2, 50);  
  } 
  else if (gameWon) {
    fill(0, 140, 0);
    textStyle(BOLD);
    text("ROUND 1 COMPLETE! AMAZING!", width / 2, 50); 
  } 
  else {
    text("Round 1 - Time remaining: " + nf(timeRemaining, 1, 0), width / 2, 50);
  }
}

function startRound2() { 
  round = 2; 
  
  btn1.hide();
  btn2.hide();
  btn3.hide(); 
  nextRoundBtn.hide(); 
  tryAgainBtn.hide();
  
  btn4.show();
  btn5.show();
  btn6.show();
  btn7.show();
  btn8.show(); 

  restartCurrentRound();
}

function playRound2() {
  background(135, 206, 235); 
  
  if ((!gameOver) && (!gameWon)) {
    timeRemaining -= deltaTime / 1000;
    if (timeRemaining <= 0) {
      timeRemaining = 0;
      gameOver = true;
      handleLoss(); 
    }
  }

  textAlign(CENTER, TOP);
  fill(255);
  noStroke();
  textFont('Courier New');
  textStyle(NORMAL);
  textSize(28);
  
  if (pressedD && pressedE && pressedF && pressedG && pressedH && !gameOver) {
    gameWon = true; 
    thirdRoundBtn.show();
  }

  if (gameOver && !gameWon) {
    fill(255, 80, 80);
    text("Round 2 Time's up! You lose!", width / 2, 50);
  } 
  else if (gameWon) { 
    fill(0, 140, 0);
    textStyle(BOLD);
    text("GREAT JOB! YOU BEAT ROUND 2!", width / 2, 50);
  } 
  else {
    text("Round 2 - Time remaining: " + nf(timeRemaining, 1, 0), width / 2, 80);
  }
}

function startRound3() {
  round = 3; 

  btn4.hide();
  btn5.hide();
  btn6.hide();
  btn7.hide();
  btn8.hide();
  thirdRoundBtn.hide();
  tryAgainBtn.hide();

  btn9.show();
  btn10.show();
  btn11.show();
  btn12.show();
  btn13.show();
  btn14.show(); 

  restartCurrentRound();
}

function playRound3() {
  background(136, 206, 235);

  if ((!gameOver) && (!gameWon)) {
    timeRemaining -= deltaTime / 1000;
    if (timeRemaining <= 0) {
      timeRemaining = 0;
      gameOver = true;
      handleLoss(); 
    }
  }

  textAlign(CENTER, TOP);
  fill(255);
  noStroke();
  textFont('Courier New');
  textStyle(NORMAL);
  textSize(28);

  if (pressedI && pressedJ && pressedK && pressedL && pressedM && pressedN && !gameOver) {
    gameWon = true; 
  }

  if (gameOver && !gameWon) {
    fill(255, 80, 80);
    text("Round 3 Time's up! You lose!", width / 2, 50);
  } 
  else if (gameWon) {
    triggerStars(); 
    fill(0, 255, 100);
    textStyle(BOLD);
    text("INCREDIBLE! YOU WON!", width / 2, 50);
  } 
  else {
    text("Round 3 - Time remaining: " + nf(timeRemaining, 1, 0), width / 2, 80);
  }
}

function keyPressed() {
  if ((round === 1) && (!gameOver)) {
    if ((key === 'A') || (key === 'a')) {
      changeColorOfBtn1();
      btn1.html('Great job!');
      pressedA = true; 
    }
    if ((key === 'B') || (key === 'b')) {
      changeColorOfBtn2();
      btn2.html('Incredible!'); 
      pressedB = true;
    }
    if ((key === 'C') || (key === 'c')) {
      changeColorOfBtn3();
      btn3.html('Amazing job!');
      pressedC = true;
    }
  }
  else if ((round === 2) && (!gameOver)) {
    if ((key === 'D') || (key === 'd')) {
      changeColorOfBtn4();
      btn4.html('Amazing job!');
      pressedD = true;
    }
    if ((key === 'E') || (key === 'e')) {
      changeColorOfBtn5();
      btn5.html('Amazing job!');
      pressedE = true;
    }
    if ((key === 'F') || (key === 'f')) {
      changeColorOfBtn6();
      btn6.html('Amazing job!');
      pressedF = true;
    }
    if ((key === 'G') || (key === 'g')) {
      changeColorOfBtn7();
      btn7.html('Amazing job!');
      pressedG = true;
    }
    if ((key === 'H') || (key === 'h')) {
      changeColorOfBtn8();
      btn8.html('Amazing job!');
      pressedH = true;
    }
  }
  else if (round === 3 && !gameOver) {
    if ((key === 'I') || (key === 'i')) {
      changeColorOfBtn9();
      btn9.html('Wow! Fantastic!'); 
      pressedI = true; 
    }
    if ((key === 'J') || (key === 'j')) {
      changeColorOfBtn10();
      btn10.html('Great work!');
      pressedJ = true;
    }
    if ((key === 'K') || (key === 'k')) {
      changeColorOfBtn11(); 
      btn11.html('Great!'); 
      pressedK = true; 
    }
    if ((key === 'L') || (key === 'l')) {
      changeColorOfBtn12();
      btn12.html('Nice!');
      pressedL = true; 
    }
    if ((key === 'M') || (key === 'm')) {
      changeColorOfBtn13();
      btn13.html('Awesomesauce!');
      pressedM = true; 
    }
    if ((key === 'N') || (key === 'n')) {
      changeColorOfBtn14();
      btn14.html('Woohoo!');
      pressedN = true; 
    }
  }
}

function handleLoss() {
  tryAgainBtn.show(); 
  if (round === 1 && gameOver) {
    btn1.html('locked');
    btn2.html('locked');
    btn3.html('locked');
    btn1.style('background-color', '#D3D3D3');
    btn2.style('background-color', '#d3d3d3');
    btn3.style('background-color', '#d3d3d3');
  }
  else if (round === 2 && gameOver) {
    btn4.html('locked');
    btn5.html('locked');
    btn6.html('locked');
    btn7.html('locked');
    btn8.html('locked');
    btn4.style('background-color', '#d3d3d3');
    btn5.style('background-color', '#d3d3d3');
    btn6.style('background-color', '#d3d3d3');
    btn7.style('background-color', '#d3d3d3');
    btn8.style('background-color', '#d3d3d3');
  }
  else if (round === 3 && gameOver) {
    btn9.html('locked');
    btn10.html('locked');
    btn11.html('locked');
    btn12.html('locked');
    btn13.html('locked');
    btn14.html('locked'); 
    btn9.style('background-color', '#d3d3d3');
    btn10.style('background-color', '#d3d3d3');
    btn11.style('background-color', '#d3d3d3');
    btn12.style('background-color', '#d3d3d3');
    btn13.style('background-color', '#d3d3d3');
    btn14.style('background-color', '#d3d3d3');     
  }
}

function restartCurrentRound() {
  tryAgainBtn.hide();
  gameOver = false;
  gameWon = false;

  if (round === 1) {
    timeRemaining = 10;
    pressedA = false;
    pressedB = false;
    pressedC = false;

    btn1.html("Press A");
    btn2.html("Press B");
    btn3.html("Press C");
    btn1.style('background-color', '#FFd700');
    btn2.style('background-color', '#FFd700');
    btn3.style('background-color', '#FFd700');
  }
  else if (round === 2) {
    timeRemaining = 7; 

    pressedD = false;
    pressedE = false;
    pressedF = false;
    pressedG = false;
    pressedH = false; 

    btn4.html("Press D");
    btn5.html("Press E");
    btn6.html("Press F");
    btn7.html("Press G");
    btn8.html("Press H");
    btn4.style('background-color', '#FFd700');
    btn5.style('background-color', '#FFd700');
    btn6.style('background-color', '#FFd700');
    btn7.style('background-color', '#FFd700');
    btn8.style('background-color', '#FFd700');
  }
  else if (round === 3) {
    timeRemaining = 5; 

    pressedI = false;
    pressedJ = false;
    pressedK = false;
    pressedL = false;
    pressedM = false;
    pressedN = false;

    btn9.html("Press I");
    btn10.html("Press J");
    btn11.html("Press K");
    btn12.html("Press L");
    btn13.html("Press M");
    btn14.html("Press N");
    btn9.style('background-color', '#FFd700');
    btn10.style('background-color', '#FFd700');
    btn11.style('background-color', '#FFd700');
    btn12.style('background-color', '#FFd700');
    btn13.style('background-color', '#FFd700');
    btn14.style('background-color', '#FFd700');
  }
}

function triggerStars() {
  for (let i = stars.length - 1; i >= 0; i--) {
    let s = stars[i];
    s.x += s.vx; 
    s.y += s.vy; 
    s.alpha -= 4; 
       
    fill(255, 255, 255, s.alpha);
    noStroke();
    ellipse(s.x, s.y, s.size, s.size);
    
    if (s.alpha <= 0) {
      stars.splice(i, 1);
    }
  }
  for (let j = moreColorStars.length - 1; j >= 0; j--) {
    let t = moreColorStars[j];
    t.x += t.vx; 
    t.y += t.vy; 
    t.alpha -= 4; 
        
    fill(255, 105, 180, t.alpha);
    noStroke();
    ellipse(t.x, t.y, t.size, t.size);
        
    if (t.alpha <= 0) {
      moreColorStars.splice(j, 1);
    }
  }
  for (let k = goldStars.length - 1; k >= 0; k--) {
    let u = goldStars[k];
    u.x += u.vx;
    u.y += u.vy;
    u.alpha -= 3;

    fill(255, 215, 0, u.alpha);
    noStroke(); 
    ellipse(u.x, u.y, u.size, u.size); 

    if (u.alpha <= 0) {
      goldStars.splice(k, 1); 
    }
  }

  for (let i = 0; i < 40; i++) {
    stars.push({
      x: random(width), 
      y: random(height),
      vx: random(-1, 0),
      vy: random(-1, 2),
      size: random(2, 9),
      alpha: 200
    });
  }
  for (let j = 0; j < 20; j++) {
    moreColorStars.push({
      x: random(width),
      y: random(height),
      vx: random(-1, 0),
      vy: random(-1, 2),
      size: random(2, 9),
      alpha: 200
    });
  }
  for (let k = 0; k < 15; k++) {
    goldStars.push({
      x: random(width),
      y: random(height),
      vx: random(-1, 1),
      vy: random(-1, 3),
      size: random(2, 7),
      alpha: 200
    });
  }
}

function changeColorOfBtn1() { btn1.style('background-color', '#00ff00'); }
function changeColorOfBtn2() { btn2.style('background-color', '#00ff00'); }
function changeColorOfBtn3() { btn3.style('background-color', '#00ff00'); }
function changeColorOfBtn4() { btn4.style('background-color', '#00ff00'); }
function changeColorOfBtn5() { btn5.style('background-color', '#00ff00'); }
function changeColorOfBtn6() { btn6.style('background-color', '#00ff00'); } 
function changeColorOfBtn7() { btn7.style('background-color', '#00ff00'); }
function changeColorOfBtn8() { btn8.style('background-color', '#00ff00'); }
function changeColorOfBtn9() { btn9.style('background-color', '#00ff00'); }
function changeColorOfBtn10() { btn10.style('background-color', '#00ff00'); }
function changeColorOfBtn11() { btn11.style('background-color', '#00ff00'); }
function changeColorOfBtn12() { btn12.style('background-color', '#00ff00'); }
function changeColorOfBtn13() { btn13.style('background-color', '#00ff00'); }
function changeColorOfBtn14() { btn14.style('background-color', '#00ff00'); }