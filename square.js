class Square extends Shape {
  //declare class fields
  #length;

  //declare class constructor
  constructor(xCoord, yCoord, l) {
    super(xCoord, yCoord);
    this.#length = l;
  }

  //declare class functions
  draw() {
    fill(46, 209, 193);
    rect(super.xCoord, super.yCoord, this.#length, this.#length);
  }

  moveLeft() {
    if (super.xCoord > 0) {
      //stop when touching left border
      super.xCoord -= 5;
    }
  }

  moveRight() {
    if (super.xCoord < 400 - this.#length) {
      //stop when touching right border
      super.xCoord += 5;
    }
  }

  moveUp() {
    if (super.yCoord > 0) {
      //stop when touching top border
      super.yCoord -= 5;
    }
  }

  moveDown() {
    if (super.yCoord < 400 - this.#length) {
      //stop when touching bottom border
      super.yCoord += 5;
    }
  }

  //declare getters and setter
  get length() {
    return this.#length;
  }

  set length(l) {
    this.#length = l;
  }
}
