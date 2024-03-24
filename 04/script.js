const canvas = document.getElementById('canvans1');
const ctx = canvas.getContext('2d');
canvas.width = 500;
canvas.height = 700;
const explosions = [];

class Explosion {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.spriteWidth = 200;
        this.spriteHeight = 179;
        this.width = this.spriteWidth / 2;
        this.height = this.spriteHeight / 2;
        this.image = new this.image();
        this.image.src = '../src/img/04/boom.png';
        this.frame = 0;
    }
    update() {
        this.frame++;
    }
    draw() {
        ctx.drawImage(this.image, this.spriteHeight * this.frame, 0, this.spriteWidth, this.spriteHeight, this.x, this.y, this.width, this.height);

    }
}

window.addEventListener('click', function(e){
    console(e);
    ctx.fillRect(x, y, width, height);



});