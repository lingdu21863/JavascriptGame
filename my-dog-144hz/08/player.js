import { SittingLeft, SittingRight, StadingLeft, StadingRight } from "./state.js";

export default class Player {
    constructor(gameWidht, gameHeight) {
        this.gameWidht = gameWidht;
        this.gameHeight = gameHeight;
        this.states = [new StadingLeft(this), new StadingRight(this), new SittingLeft(this), new SittingRight(this)];
        this.currentState = this.states[1];
        this.image = document.getElementById("dogImage");
        this.width = 200;
        this.height = 181.83;
        this.x = this.gameWidht / 2 - this.width / 2;
        this.y = this.gameHeight - this.height;
        this.frameX = 0;
        this.frameY = 0;
    }

    darw(context) {
        context.drawImage(this.image, this.width * this.frameX, this.height * this.frameY, this.width, this.height, this.x, this.y, this.width, this.height);

    }
    update(input) {
        this.currentState.handleInput(input);
    }
    setState(state) {
        this.currentState = this.states[state];
        this.currentState.enter();
    }
}