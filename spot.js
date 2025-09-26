class Spot extends Shape {
  //declare class fields
  #diameter;

  //declare class constructor
  constructor(xCoord, yCoord, d) {
    super(xCoord, yCoord);
    this.#diameter = d;
  }

  //declare class functions
  draw() {
    fill(234, 21, 80);
    ellipse(super.xCoord, super.yCoord, this.#diameter, this.#diameter);
  }

  moveLeft() {
    if (super.xCoord > 0 + this.#diameter / 2) {
      //stop when touching left border
      super.xCoord -= 5;
    }
  }

  moveRight() {
    if (super.xCoord < 400 - this.#diameter / 2) {
      //stop when touching right border
      super.xCoord += 5;
    }
  }

  moveUp() {
    if (super.yCoord > 0 + this.#diameter / 2) {
      //stop when touching top border
      super.yCoord -= 5;
    }
  }

  moveDown() {
    if (super.yCoord < 400 - this.#diameter / 2) {
      //stop when touching bottom border
      super.yCoord += 5;
    }
  }

  //declare getters and setters
  get diameter() {
    return this.#diameter;
  }

  set diameter(d) {
    this.#diameter = d;
  }
}
