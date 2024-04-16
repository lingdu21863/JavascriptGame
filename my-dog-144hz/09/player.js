import { Sitting, Running, Jumping, Falling } from "./playerStates.js";

export class Player {
    constructor(game) {
        this.game = game;
        this.width = 100;
        this.height = 92;
        this.x = 0;
        this.y = this.game.height - this.height;
        this.vy = 0;
        this.weight = 1;
        this.image = document.getElementById('player');
        this.frameX = 0;
        this.frameY = 0;
        this.maxFrame;
        this.fps = 30;
        this.frameInterval = 1000 / this.fps;
        this.frameTimer = 0;
        this.speed = 0;
        this.maxSpeed = 5;
        this.states = [new Sitting(this), new Running(this), new Jumping(this), new Falling(this)];
        this.currentSate = this.states[0];
        this.currentSate.enter();
    }
    update(input, deltaTime) {

        this.currentSate.handleInput(input);
        // 水平移动
        this.x += this.speed;
        if (input.includes('ArrowRight')) this.speed = this.maxSpeed;
        else if (input.includes('ArrowLeft')) this.speed = -this.maxSpeed;
        else this.speed = 0;
        if (this.x < 0) this.x = 0;
        if (this.x > this.game.width - this.width) this.x = this.game.width - this.width;
        // 垂直移动
        this.y += this.vy;
        if (!this.onGround()) this.vy += this.weight;
        else this.vy = 0;
        // 精灵动画
        if (this.frameTimer > this.frameInterval) {
            this.frameTimer = 0;
            if (this.frameX < this.maxFrame) this.frameX++;
            else this.frameX = 0;
        } else {
            this.frameTimer += deltaTime;
        }
        //console.log(this.frameX);
        // thisframeTimer 数值获取不到
        console.log(this.frameTimer);
        // if (this.frameX < this.maxFrame) this.frameX++;
        // else this.frameX = 0;


    }
    draw(context) {
        context.drawImage(this.image, this.frameX * this.width, this.frameY * this.height, this.width, this.height, this.x, this.y, this.width, this.height);
    }

    onGround() {
        return this.y >= this.game.height - this.height;
    }

    setState(state) {
        this.currentSate = this.states[state];
        this.currentSate.enter();
    }
}