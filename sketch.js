var bgImage;

function preload() {
  bgImage = loadImage("/images/naturebackground.png");
}

function setup() {
  createCanvas(400, 400);
  background(255);
  noStroke();

  checkboxSp = createCheckbox("Spot", true); //checkbox to toggle spot movement, automatically checked at start
  checkboxSq = createCheckbox("Square", true); //checkbox to toggle square movement, automatically checked at start
  checkboxTr = createCheckbox("Triangle", true); //checkbox to toggle triangle movement, automatically checked at start

  buttonReset = createButton("Reset"); //reset button
  buttonReset.position(350, 405);

  buttonHelp = createButton("Help"); //help button
  buttonHelp.position(350, 430);

  radioMode = createRadio(); //radio buttons to change mode
  radioMode.option("Default Mode");
  radioMode.option("Draw Mode");
  radioMode.selected("Default Mode");

  //create instances
  sp = new Spot(190, 130, 30);
  sq = new Square(150, 150, 30);
  tr = new Triangle(120, 120, 140, 150, 160, 120);
}

function draw() {
  if (radioMode.value() == "Default Mode") {
    background(bgImage); //clear bg every time draw runs
  } else if (radioMode.value() == "Draw Mode") {
    background(255, 0.9); //transparent bg
  }

  //display shapes
  sp.draw();
  sq.draw();
  tr.draw();

  //movement
  if (keyIsPressed) {
    switch (keyCode) {
      case 76: //l key
        if (checkboxSp.checked()) {
          sp.moveLeft();
        }
        if (checkboxSq.checked()) {
          sq.moveLeft();
        }
        if (checkboxTr.checked()) {
          tr.moveLeft();
        }
        break; 
      case 82: //r key
        if (checkboxSp.checked()) {
          sp.moveRight();
        }
        if (checkboxSq.checked()) {
          sq.moveRight();
        }
        if (checkboxTr.checked()) {
          tr.moveRight();
        }
        break;
      case 85: //u key
        if (checkboxSp.checked()) {
          sp.moveUp();
        }
        if (checkboxSq.checked()) {
          sq.moveUp();
        }
        if (checkboxTr.checked()) {
          tr.moveUp();
        }
        break; 
      case 68: //d key
        if (checkboxSp.checked()) {
          sp.moveDown();
        }
        if (checkboxSq.checked()) {
          sq.moveDown();
        }
        if (checkboxTr.checked()) {
          tr.moveDown();
        }
    }
  }

  //reset
  buttonReset.mousePressed(reset); //calls reset function on button press

  //help
  buttonHelp.mousePressed(help); //calls help function on button press

  //bushes
  if (radioMode.value() == "Default Mode") { //allows shapes to go behind bushes in default mode
    bush(20, 230);
    bush(60, 330);
    bush(250, 220);
    bush(300, 350);
    bush(330, 70);
  }
}

function reset() {
  sp.reset();
  sq.reset();
  tr.reset(); //sends shapes to original coords at instantiation
}

function help() {
  window.alert(
    "Use the 'l' key to move left, 'r' to move right, 'u' to move up, and 'd' to move down. Which shapes are moving can be controlled by checking and unchecking the checkboxes next to their names. Press 'reset' to return all shapes to their original positions. Use the radio buttons to switch between modes. In 'Default Mode', shapes move as normal and can be hidden behind the bushes. In 'Draw Mode', the background fades slightly and the shapes will draw a trail behind them as they move. The trails will disappear once you return to default mode."
  ); //creates browser alert box
}

function bush(x, y) {
  fill(34, 177, 76);
  ellipse(x, y, 40, 40);
  ellipse(x + 30, y, 40, 40);
  ellipse(x + 60, y, 40, 40);
  ellipse(x + 15, y - 20, 40, 40);
  ellipse(x + 45, y - 20, 40, 40);
}

