class Triangle extends Shape {
  //declare class fields
  #x2;
  #y2;
  #x3;
  #y3;
  #resetX2;
  #resetY2;
  #resetX3;
  #resetY3;

  //declare class constructor
  constructor(xCoord, yCoord, x2, y2, x3, y3) {
    super(xCoord, yCoord);
    this.#x2 = x2;
    this.#y2 = y2;
    this.#x3 = x3;
    this.#y3 = y3;

    this.#resetX2 = x2;
    this.#resetY2 = y2;
    this.#resetX3 = x3;
    this.#resetY3 = y3;
  }

  //declare class functions
  draw() {
    fill(163, 73, 164);
    triangle(super.xCoord, super.yCoord, this.#x2, this.#y2, this.#x3, this.#y3);
  }

  moveLeft() {
    if (super.xCoord > 0) {
      //stop when touching left border
      super.xCoord -= 5;
      this.#x2 -= 5;
      this.#x3 -= 5;
    }
  }

  moveRight() {
    if (this.#x3 < 400) {
      //stop when touching right border
      super.xCoord += 5;
      this.#x2 += 5;
      this.#x3 += 5;
    }
  }

  moveUp() {
    if (super.yCoord > 0) {
      //stop when touching top border
      super.yCoord -= 5;
      this.#y2 -= 5;
      this.#y3 -= 5;
    }
  }

  moveDown() {
    if (this.#y2 < 400) {
      //stop when touching bottom border
      super.yCoord += 5;
      this.#y2 += 5;
      this.#y3 += 5;
    }
  }

  reset() {
    super.xCoord = super.resetX;
    super.yCoord = super.resetY;
    this.#x2 = this.#resetX2;
    this.#y2 = this.#resetY2;
    this.#x3 = this.#resetX3;
    this.#y3 = this.#resetY3;
  }

  //declare getters and setters
  get x2() {
    return this.#x2;
  }

  get y2() {
    return this.#y2;
  }

  get x3() {
    return this.#x3;
  }

  get y3() {
    return this.#y3;
  }

  set x2(x2) {
    this.#x2 = x2;
  }

  set y2(y2) {
    this.#y2 = y2;
  }

  set x3(x3) {
    this.#x3 = x3;
  }

  set y3(y3) {
    this.#y3 = y3;
  }
}
