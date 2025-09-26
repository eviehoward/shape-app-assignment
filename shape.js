class Shape {
    //declare class fields
    #xCoord;
    #yCoord;
    #resetX;
    #resetY;

    //declare class constructor
    constructor(xCoord, yCoord) {
        this.#xCoord = xCoord;
        this.#yCoord = yCoord;
        this.#resetX = xCoord;
        this.#resetY = yCoord;
    }

    //class methods
    reset() {
        this.#xCoord = this.#resetX;
        this.#yCoord = this.#resetY;
    }

    //declare getters and setters
    get xCoord() {
        return this.#xCoord;
    }

    get yCoord() {
        return this.#yCoord;
    }

    get resetX() {
        return this.#resetX;
    }

    get resetY() {
        return this.#resetY;
    }

    set xCoord(x) {
        this.#xCoord = x;
    }

    set yCoord(y) {
        this.#yCoord = y;
    }

    set resetX(x) {
        this.#resetX = x;
    }

    set resetY(y) {
        this.#resetY = y;
    }
}
